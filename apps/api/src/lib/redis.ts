import Redis from "ioredis";
import { env } from "../config/env";

export const redis = new Redis(env.redisUrl, {
  maxRetriesPerRequest: 3,
  tls: {}, // force TLS explicitly — required for Upstash, rediss:// alone wasn't enough
  family: 4, // force IPv4 — avoids IPv6 resolution issues seen against Upstash
  connectTimeout: 15000,
  retryStrategy(times) {
    return Math.min(times * 200, 3000);
  },
  reconnectOnError(err) {
    const targetErrors = ["ECONNRESET", "ETIMEDOUT", "READONLY"];
    return targetErrors.some((e) => err.message.includes(e));
  },
});

redis.on("connect", () => {
  console.log("[redis] connected");
});

redis.on("ready", () => {
  console.log("[redis] ready");
});

redis.on("error", (err) => {
  console.error("[redis] connection error:", err.message);
});

redis.on("reconnecting", () => {
  console.log("[redis] reconnecting...");
});