import express from "express";
import { databases, Query } from "../services/appwriteClient.js";

const router = express.Router();

router.get("/:uid", async (req, res, next) => {
  try {
    const { uid } = req.params;

    if (!uid) return res.status(400).json({ error: "User ID required" });

    const logs = await databases.listDocuments(
      process.env.DATABASE_ID,
      process.env.LOGS_COLLECTION_ID,
      [Query.equal("userId", [uid]), Query.limit(50)]
    );

    const sleepData = logs.documents.map((d) => d.sleep || 0);
    const avgSleep = sleepData.length
      ? (sleepData.reduce((a, b) => a + b, 0) / sleepData.length).toFixed(1)
      : 0;

    res.json({
      sleepData,
      averageSleep: Number(avgSleep),
      message:
        avgSleep >= 7
          ? "Great job! You’re getting enough rest 😴"
          : "Try to improve your sleep schedule 💤",
    });
  } catch (err) {
    next(err);
  }
});

export default router;
