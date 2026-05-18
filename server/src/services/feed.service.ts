import { Feed } from "../models/feed.model";
import { cacheService, CACHE_KEYS } from "./cache.service";
import { CreateFeedDTO, IFeed, PaginatedResponse } from "../types";
import { logger } from "../utils/logger";

export const feedService = {
  async getAllFeeds(page: number = 1, limit: number = 20): Promise<PaginatedResponse<IFeed[]>> {
    const cacheKey = CACHE_KEYS.FEEDS_PAGE(page, limit);

    const cached = await cacheService.get<PaginatedResponse<IFeed[]>>(cacheKey);
    if (cached) return cached;

    const skip = (page - 1) * limit;
    const [feeds, total] = await Promise.all([
      Feed.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Feed.countDocuments(),
    ]);

    const result: PaginatedResponse<IFeed[]> = {
      success: true,
      data: feeds as IFeed[],
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };

    await cacheService.set(cacheKey, result);
    return result;
  },

  async createFeed(dto: CreateFeedDTO): Promise<IFeed> {
    const feed = await Feed.create(dto);
    logger.info(`✅ Feed created: ${feed._id}`);

    // Invalidate all feed caches
    await cacheService.invalidatePattern("feeds:*");

    return feed;
  },

  async getFeedById(id: string): Promise<IFeed | null> {
    return Feed.findById(id).lean() as Promise<IFeed | null>;
  },
};
