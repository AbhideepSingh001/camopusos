import rateLimit from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { redis } from "../lib/redis";

export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Try again in a few minutes." },
  store: new RedisStore({
    // rate-limit-redis expects an ioredis-compatible call signature
    sendCommand: (...args: string[]) => redis.call(...args) as Promise<any>,
    prefix: "rl:login:",
  }),
});