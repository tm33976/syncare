import express from "express";
import { databases, Query } from "../services/appwriteClient.js";

const router = express.Router();

router.get("/:uid", async (req, res, next) => {
  try {
    const { uid } = req.params;
    const response = await databases.listDocuments(
      process.env.DATABASE_ID,
      process.env.ACHIEVEMENTS_COLLECTION_ID,
      [Query.equal("userId", [uid])]
    );
    res.json(response.documents);
  } catch (err) {
    next(err);
  }
});

export default router;
