import { Request, Response } from "express";
import { feedService } from "../services/feed.service";
import { emitFeedCreated } from "../sockets/socket.manager";
import { logger } from "../utils/logger";

export const getFeeds = async (req: Request, res: Response): Promise<void> => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = Math.min(parseInt(req.query.limit as string) || 20, 100);

  const result = await feedService.getAllFeeds(page, limit);

  res.status(200).json(result);
};

export const createFeed = async (req: Request, res: Response): Promise<void> => {
  const { title, description } = req.body;

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    res.status(400).json({ success: false, error: "Title is required and must be a non-empty string" });
    return;
  }

  if (!description || typeof description !== "string" || description.trim().length === 0) {
    res.status(400).json({ success: false, error: "Description is required and must be a non-empty string" });
    return;
  }

  if (title.trim().length > 200) {
    res.status(400).json({ success: false, error: "Title cannot exceed 200 characters" });
    return;
  }

  if (description.trim().length > 2000) {
    res.status(400).json({ success: false, error: "Description cannot exceed 2000 characters" });
    return;
  }

  const feed = await feedService.createFeed({
    title: title.trim(),
    description: description.trim(),
  });

  // Emit realtime event to all connected clients
  emitFeedCreated(feed.toObject());

  logger.info(`📝 New feed posted: "${feed.title}"`);

  res.status(201).json({
    success: true,
    data: feed,
    message: "Feed created successfully",
  });
};
