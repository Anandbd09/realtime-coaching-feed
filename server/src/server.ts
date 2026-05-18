import "dotenv/config";
import http from "http";
import express from "express";
import cors from "cors";
import morgan from "morgan";

import { connectDB } from "./config/database";
import { connectRedis } from "./config/redis";
import { initSocket } from "./sockets/socket.manager";
import feedRoutes from "./routes/feed.routes";
import { notFound, errorHandler } from "./middleware/errorHandler";
import { logger } from "./utils/logger";

const app = express();
const httpServer = http.createServer(app);

// ─── Middleware ───────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

app.use(
  morgan("combined", {
    stream: { write: (msg) => logger.http(msg.trim()) },
  })
);

// ─── Health Check ─────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// ─── Routes ───────────────────────────────────────────────────────
app.use("/api/feed", feedRoutes);

// ─── 404 + Error Handlers ─────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Initialize Socket.IO ─────────────────────────────────────────
initSocket(httpServer);

// ─── Start Server ─────────────────────────────────────────────────
const PORT = parseInt(process.env.PORT || "5000", 10);

const start = async () => {
  await connectDB();
  connectRedis();

  httpServer.listen(PORT, () => {
    logger.info(`🚀 Server running on http://localhost:${PORT}`);
    logger.info(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
    logger.info(`📡 Socket.IO enabled`);
  });
};

// Graceful shutdown
const shutdown = async (signal: string) => {
  logger.info(`\n${signal} received. Shutting down gracefully...`);
  httpServer.close(() => {
    logger.info("HTTP server closed");
    process.exit(0);
  });
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled Rejection:", reason);
});

start();
