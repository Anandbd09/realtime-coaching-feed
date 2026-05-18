import Redis from "ioredis";
import { logger } from "../utils/logger";

let redisClient: Redis | null = null;
let isRedisConnected = false;

export const connectRedis = (): Redis | null => {
  const redisUrl = process.env.REDIS_URL || "redis://localhost:6379";

  try {
    redisClient = new Redis(redisUrl, {
      lazyConnect: true,
      retryStrategy: (times: number) => {
        if (times > 3) {
          logger.warn("Redis max retries reached. Disabling cache.");
          return null; // stop retrying
        }
        return Math.min(times * 500, 2000);
      },
      reconnectOnError: (err) => {
        logger.warn("Redis reconnect on error:", err.message);
        return true;
      },
      maxRetriesPerRequest: 1,
    });

    redisClient.on("connect", () => {
      isRedisConnected = true;
      logger.info("✅ Redis connected");
    });

    redisClient.on("ready", () => {
      isRedisConnected = true;
      logger.info("✅ Redis ready");
    });

    redisClient.on("error", (err) => {
      isRedisConnected = false;
      logger.warn(`⚠️  Redis error (non-fatal): ${err.message}`);
    });

    redisClient.on("close", () => {
      isRedisConnected = false;
      logger.warn("Redis connection closed");
    });

    redisClient.connect().catch((err) => {
      logger.warn(`⚠️  Redis initial connect failed (app will work without cache): ${err.message}`);
    });

    return redisClient;
  } catch (err) {
    logger.warn("⚠️  Redis setup failed. App running without cache.");
    return null;
  }
};

export const getRedisClient = (): Redis | null => redisClient;
export const isRedisReady = (): boolean => isRedisConnected;
