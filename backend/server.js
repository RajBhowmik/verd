import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

import prisma from "./config/db.js";
import authRoutes from "./routes/auth.js";
import brandRoutes from "./routes/brands.js";
import productRoutes from "./routes/products.js";
import quizRoutes from "./routes/quiz.js";
import dashboardRoutes from "./routes/dashboard.js";
import reportRoutes from "./routes/reports.js";
import popupRoutes from "./routes/popups.js";
import applicationRoutes from "./routes/applications.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(express.json({ limit: "1mb" }));

// Global API rate limit, with a tighter cap on auth.
app.use("/api", rateLimit({ windowMs: 60_000, max: 200 }));
app.use("/api/auth", rateLimit({ windowMs: 60_000, max: 10 }));

app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", db: "ok" });
  } catch {
    res.status(503).json({ status: "down", db: "fail" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/products", productRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/popups", popupRoutes);
app.use("/api/applications", applicationRoutes);

// Serve the built SPA.
const distPath = path.join(__dirname, "../frontend/dist");
app.use(express.static(distPath));
app.get("*", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// Error sanitization.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Verdé API listening on ${PORT}`);
});

process.on("SIGTERM", () => server.close(() => prisma.$disconnect()));
process.on("SIGINT", () => server.close(() => prisma.$disconnect()));