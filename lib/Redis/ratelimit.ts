import { Ratelimit } from "@upstash/ratelimit";
import redis from "./redis";

// Sensitive Endpoint for speciic endpoints
export const sensitiveRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "10 s"),
  analytics: true,
  prefix: "invoicer:sensitive",
});

// Login, signup and contact: slow enough to stop password guessing and spam
export const authRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, "5 m"),
  analytics: true,
  prefix: "invoicer:auth",
});

// general rate Liimit for all endpoints
export const generalRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(60, "1 m"),
  analytics: true,
  prefix: "invoicer:general",
});