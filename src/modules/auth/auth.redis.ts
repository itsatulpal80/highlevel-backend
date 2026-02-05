import redis from "../../config/redis";

/**
 * Redis is used ONLY for:
 * - OTP resend cooldown
 * - OTP attempt limit (brute force protection)
 * OTP value is NEVER stored here
 */
export const authRedis = {
  /* =====================
     RESEND CONTROL
  ===================== */
  async set(key: string, value: string, ttlSeconds: number) {
    await redis.set(key, value, "EX", ttlSeconds);
  },

  async get(key: string) {
    return redis.get(key);
  },

  async del(key: string) {
    await redis.del(key);
  },

  /* =====================
     ATTEMPT LIMITING
  ===================== */
  async incr(key: string) {
    return redis.incr(key);
  },

  async expire(key: string, ttlSeconds: number) {
    await redis.expire(key, ttlSeconds);
  },
};
