import Redis from "ioredis";
import { logger } from "./logger";

if (!process.env.REDIS_URL) {
  throw new Error("❌ REDIS_URL is missing in environment variables");
}

const redis = new Redis(process.env.REDIS_URL, {
  tls: {}, // 🔥 required for Upstash
});

redis.on("connect", () => {
  logger.info("✅ Redis connected (Upstash)");
});

redis.on("error", (err) => {
  logger.error("❌ Redis error", err);
});

export default redis;
