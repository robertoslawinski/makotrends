import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDb } from "../config/db.js";
import { weeklyPredictions, weeklyRoundOpensAt } from "../data/weeklyPredictions.js";
import { validateWeeklyBatch } from "./validateWeeklyBatch.js";
import Prediction from "../models/Prediction.js";
import User from "../models/User.js";

dotenv.config();

const adminEmail = process.env.ADMIN_EMAIL;

const upsertWeeklyMarkets = async () => {
  const now = new Date();
  const opensAt = validateWeeklyBatch(weeklyRoundOpensAt, weeklyPredictions);
  if (!opensAt || now < opensAt || now.getTime() >= opensAt.getTime() + 24 * 60 * 60 * 1000) {
    console.log("No weekly batch in its publication window.");
    return;
  }
  if (weeklyPredictions.some((market) => new Date(market.deadline) <= now)) {
    throw new Error("Cannot publish a batch with an expired voting deadline");
  }

  if (!adminEmail) {
    throw new Error("ADMIN_EMAIL is required");
  }

  await connectDb();

  const admin = await User.findOne({ email: adminEmail, role: "admin" });
  if (!admin) {
    throw new Error("Admin user not found. Run npm run admin:reset --prefix backend first.");
  }

  let created = 0;
  const documents = weeklyPredictions.map((market) => new Prediction({
    ...market,
    status: "open",
    result: null,
    createdBy: admin._id
  }));
  for (const document of documents) await document.validate();

  for (const document of documents) {
    const result = await Prediction.updateOne(
      { title: document.title },
      { $setOnInsert: { ...document.toObject(), createdAt: now, updatedAt: now } },
      { upsert: true, timestamps: false }
    );
    created += result.upsertedCount;
  }

  console.log("Weekly markets are ready");
  console.log(`Created: ${created}`);
  console.log(`Existing markets unchanged: ${documents.length - created}`);
  console.log("No users, votes, points, or history were deleted.");
};

upsertWeeklyMarkets()
  .catch((error) => {
    console.error("Weekly market upsert failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
