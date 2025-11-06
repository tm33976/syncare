import express from "express";
import { databases, Query } from "../services/appwriteClient.js";

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { userId, mood, note } = req.body;
    const response = await databases.createDocument(
      process.env.DATABASE_ID,
      process.env.MOODS_COLLECTION_ID,
      "unique()",
      { userId, mood, note }
    );
    res.json(response);
  } catch (err) {
    next(err);
  }
});

router.get("/:uid", async (req, res, next) => {
  try {
    const { uid } = req.params;
    const response = await databases.listDocuments(
      process.env.DATABASE_ID,
      process.env.MOODS_COLLECTION_ID,
      [Query.equal("userId", [uid]), Query.limit(50)]
    );
    res.json(response.documents);
  } catch (err) {
    next(err);
  }
});

export default router;
