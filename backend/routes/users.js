import express from "express";
import { databases, storage } from "../services/appwriteClient.js";
import { ID } from "appwrite";

const router = express.Router();

router.post("/avatar", async (req, res, next) => {
  try {
    const { userId, fileUrl } = req.body;

    const updated = await databases.updateDocument(
      process.env.DATABASE_ID,
      process.env.USERS_COLLECTION_ID,
      userId,
      { avatar: fileUrl }
    );

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
});

export default router;
