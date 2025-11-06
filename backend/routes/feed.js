import express from "express";
import { databases, Query } from "../services/appwriteClient.js";

const router = express.Router();

// Post to feed
router.post("/", async (req, res, next) => {
  try {
    const { userId, content } = req.body;
    const response = await databases.createDocument(
      process.env.DATABASE_ID,
      process.env.FEED_COLLECTION_ID,
      "unique()",
      { userId, content, createdAt: new Date().toISOString() }
    );
    res.json(response);
  } catch (err) {
    next(err);
  }
});

// Get recent feed
router.get("/", async (_, res, next) => {
  try {
    const response = await databases.listDocuments(
      process.env.DATABASE_ID,
      process.env.FEED_COLLECTION_ID,
      [Query.orderDesc("$createdAt"), Query.limit(30)]
    );
    res.json(response.documents);
  } catch (err) {
    next(err);
  }
});

export default router;
