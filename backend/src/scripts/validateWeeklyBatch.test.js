import assert from "node:assert/strict";
import test from "node:test";
import { validateWeeklyBatch } from "./validateWeeklyBatch.js";

const opens = "2026-12-06T12:00:00Z";
const batch = () => Array.from({ length: 6 }, (_, index) => ({
  title: `Market ${index}`,
  description: "Description",
  category: "Economy",
  resolutionSource: "Official source",
  resolutionCriteria: "Objective criterion",
  deadline: "2026-12-11T23:59:59Z",
  resolutionDate: "2026-12-12T12:00:00Z",
  pointsValue: 10
}));

test("accepts a UTC Sunday round and treats null as no queued round", () => {
  assert.equal(validateWeeklyBatch(opens, batch()).toISOString(), "2026-12-06T12:00:00.000Z");
  assert.equal(validateWeeklyBatch(null, []), null);
});

test("rejects off-schedule rounds and deadlines after Friday", () => {
  assert.throws(() => validateWeeklyBatch("2026-12-06T13:00:00Z", batch()), /Sunday/);
  const markets = batch();
  markets[0].deadline = "2026-12-12T00:00:00Z";
  assert.throws(() => validateWeeklyBatch(opens, markets), /Invalid/);
});

test("rejects duplicate titles and invalid point values", () => {
  const markets = batch();
  markets[1].title = "  MARKET 0  ";
  assert.throws(() => validateWeeklyBatch(opens, markets), /duplicate/);
  markets[1].title = "Market 1";
  markets[1].pointsValue = 15;
  assert.throws(() => validateWeeklyBatch(opens, markets), /Invalid/);
});
