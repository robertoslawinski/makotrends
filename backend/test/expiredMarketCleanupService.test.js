import test from "node:test";
import assert from "node:assert/strict";
import { purgeExpiredMarkets } from "../src/services/expiredMarketCleanupService.js";

const now = new Date("2026-12-09T12:00:00Z");
const fixture = ({ failDeletion = false } = {}) => {
  const state = {
    markets: [
      { _id: "closed", deadline: new Date("2026-12-01T12:00:00Z"), status: "closed" },
      { _id: "boundary", deadline: new Date("2026-12-02T12:00:00Z"), status: "resolved" },
      { _id: "stale-open", deadline: new Date("2026-12-01T12:00:00Z"), status: "open" },
      { _id: "recent", deadline: new Date("2026-12-02T12:00:00.001Z"), status: "closed" },
      { _id: "future", deadline: new Date("2026-12-10T12:00:00Z"), status: "open" }
    ],
    votes: ["closed", "boundary", "stale-open", "recent", "future"].map(
      (predictionId) => ({ predictionId })
    )
  };
  let ended = 0;
  let deleteCalls = 0;
  const session = {
    async withTransaction(callback) {
      const before = structuredClone(state);
      try { return await callback(); }
      catch (error) { Object.assign(state, before); throw error; }
    },
    async endSession() { ended++; }
  };
  const predictions = {
    find(filter) {
      assert.deepEqual(filter, { deadline: { $lte: new Date("2026-12-02T12:00:00Z") } });
      return {
        select(fields) { assert.equal(fields, "_id"); return this; },
        session(value) { assert.equal(value, session); return this; },
        async lean() { return state.markets.filter(m => m.deadline <= filter.deadline.$lte); }
      };
    },
    async deleteMany(filter, options) {
      deleteCalls++;
      assert.equal(options.session, session);
      assert.deepEqual(filter.deadline, { $lte: new Date("2026-12-02T12:00:00Z") });
      if (failDeletion) throw new Error("Market deletion failed");
      const before = state.markets.length;
      state.markets = state.markets.filter(m =>
        !(filter._id.$in.includes(m._id) && m.deadline <= filter.deadline.$lte));
      return { deletedCount: before - state.markets.length };
    }
  };
  const votes = {
    async deleteMany(filter, options) {
      deleteCalls++;
      assert.equal(options.session, session);
      const before = state.votes.length;
      state.votes = state.votes.filter(v => !filter.predictionId.$in.includes(v.predictionId));
      return { deletedCount: before - state.votes.length };
    }
  };
  return {
    state,
    args: { now, predictions, votes, startSession: async () => session },
    ended: () => ended,
    deleteCalls: () => deleteCalls
  };
};

test("purges all expired statuses at seven days, retaining newer markets and votes", async () => {
  const db = fixture();
  assert.deepEqual(await purgeExpiredMarkets(db.args), { marketsDeleted: 3, votesDeleted: 3 });
  assert.deepEqual(db.state.markets.map(m => m._id), ["recent", "future"]);
  assert.deepEqual(db.state.votes.map(v => v.predictionId), ["recent", "future"]);
  assert.equal(db.ended(), 1);
  assert.deepEqual(await purgeExpiredMarkets(db.args), { marketsDeleted: 0, votesDeleted: 0 });
  assert.equal(db.deleteCalls(), 2, "an empty retry must not issue unscoped deletes");
  assert.equal(db.ended(), 2);
});

test("market deletion failure aborts the transaction containing vote deletion", async () => {
  const db = fixture({ failDeletion: true });
  const before = structuredClone(db.state);
  await assert.rejects(purgeExpiredMarkets(db.args), /Market deletion failed/);
  assert.deepEqual(db.state, before);
  assert.equal(db.ended(), 1);
});

test("rejects an invalid clock before opening a database session", async () => {
  await assert.rejects(purgeExpiredMarkets({
    now: "invalid",
    startSession: () => assert.fail("must not open session")
  }), /Invalid cleanup time/);
});
