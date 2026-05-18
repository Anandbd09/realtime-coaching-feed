import { Router } from "express";
import { getFeeds, createFeed } from "../controllers/feed.controller";
import { asyncWrapper } from "../utils/asyncWrapper";
import rateLimit from "express-rate-limit";

const router = Router();

const createFeedLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  message: { success: false, error: "Too many feed creation requests. Please try again in a minute." },
  standardHeaders: true,
  legacyHeaders: false,
});

const getFeedsLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: { success: false, error: "Too many requests. Please slow down." },
  standardHeaders: true,
  legacyHeaders: false,
});

router.get("/", getFeedsLimiter, asyncWrapper(getFeeds));
router.post("/", createFeedLimiter, asyncWrapper(createFeed));

export default router;
