import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

import summaryRouter from "./routes/summary.js";
import moodsRouter from "./routes/moods.js";
import achievementsRouter from "./routes/achievements.js";
import feedRouter from "./routes/feed.js";
import usersRouter from "./routes/users.js";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());
app.use(morgan("dev"));

// ✅ Health check
app.get("/", (_, res) => res.send("✅ AavieCare Backend is Live!"));

// ✅ Routes
app.use("/api/summary", summaryRouter);
app.use("/api/moods", moodsRouter);
app.use("/api/achievements", achievementsRouter);
app.use("/api/feed", feedRouter);
app.use("/api/users", usersRouter);

// ✅ 404 handler
app.use((req, res) => res.status(404).json({ error: "Route not found" }));

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
