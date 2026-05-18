import { getRedisClient, isRedisReady } from "../config/redis";
import { logger } from "../utils/logger";

const DEFAULT_TTL = parseInt(process.env.CACHE_TTL || "60", 10);

export const cacheService = {
  async get<T>(key: string): Promise<T | null> {
    if (!isRedisReady()) return null;
    const client = getRedisClient();
    if (!client) return null;

    try {
      const data = await client.get(key);
      if (data) {
        logger.info(`🟢 Cache HIT for key: "${key}"`);
        return JSON.parse(data) as T;
      }
      logger.info(`🔴 Cache MISS for key: "${key}"`);
      return null;
    } catch (err) {
      logger.warn(`Cache GET failed for key "${key}":`, err);
      return null;
    }
  },

  async set(key: string, value: unknown, ttl: number = DEFAULT_TTL): Promise<void> {
    if (!isRedisReady()) return;
    const client = getRedisClient();
    if (!client) return;

    try {
      await client.setex(key, ttl, JSON.stringify(value));
      logger.debug(`📦 Cache SET for key: "${key}" (TTL: ${ttl}s)`);
    } catch (err) {
      logger.warn(`Cache SET failed for key "${key}":`, err);
    }
  },

  async del(key: string): Promise<void> {
    if (!isRedisReady()) return;
    const client = getRedisClient();
    if (!client) return;

    try {
      await client.del(key);
      logger.debug(`🗑️  Cache DEL for key: "${key}"`);
    } catch (err) {
      logger.warn(`Cache DEL failed for key "${key}":`, err);
    }
  },

  async invalidatePattern(pattern: string): Promise<void> {
    if (!isRedisReady()) return;
    const client = getRedisClient();
    if (!client) return;

    try {
      const keys = await client.keys(pattern);
      if (keys.length > 0) {
        await client.del(...keys);
        logger.debug(`🗑️  Cache invalidated ${keys.length} keys matching "${pattern}"`);
      }
    } catch (err) {
      logger.warn(`Cache pattern invalidation failed:`, err);
    }
  },
};

export const CACHE_KEYS = {
  FEEDS: "feeds",
  FEEDS_PAGE: (page: number, limit: number) => `feeds:page:${page}:limit:${limit}`,
};
