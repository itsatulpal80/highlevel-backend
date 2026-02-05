export const RedisKeys = {
  userSession: (userId: string) => `user:session:${userId}`,
  otp: (phone: string) => `otp:${phone}`,
  rateLimit: (ip: string) => `ratelimit:${ip}`,
};
