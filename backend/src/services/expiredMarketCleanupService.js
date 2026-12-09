import mongoose from "mongoose";
import Prediction from "../models/Prediction.js";
import Vote from "../models/Vote.js";

const RETENTION_MS = 7 * 24 * 60 * 60 * 1000;

export const purgeExpiredMarkets = async ({
  now = new Date(),
  predictions = Prediction,
  votes = Vote,
  startSession = () => mongoose.startSession()
} = {}) => {
  const timestamp = new Date(now).getTime();
  if (!Number.isFinite(timestamp)) throw new Error("Invalid cleanup time");
  const cutoff = new Date(timestamp - RETENTION_MS);
  const session = await startSession();

  try {
    // Keep market and vote deletion atomic, including when settlement races cleanup.
    return await session.withTransaction(async () => {
      const expired = await predictions.find({ deadline: { $lte: cutoff } })
        .select("_id").session(session).lean();
      if (expired.length === 0) return { marketsDeleted: 0, votesDeleted: 0 };

      const ids = expired.map((market) => market._id);
      const removedVotes = await votes.deleteMany(
        { predictionId: { $in: ids } }, { session }
      );
      const removedMarkets = await predictions.deleteMany(
        { _id: { $in: ids }, deadline: { $lte: cutoff } }, { session }
      );
      // User points and accumulated statistics are deliberately retained.
      return {
        marketsDeleted: removedMarkets.deletedCount,
        votesDeleted: removedVotes.deletedCount
      };
    });
  } finally {
    await session.endSession();
  }
};
