import { NextResponse } from "next/server";
import { authRatelimit, sensitiveRatelimit, generalRatelimit } from "./ratelimit";
import logger from "@/lib/logger";

type LimiterType = "auth" | "sensitive" | "general";

const LIMITERS = {
  auth: authRatelimit,
  sensitive: sensitiveRatelimit,
  general: generalRatelimit,
};

export function getClientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "anonymous";
}

export async function withRateLimit(
  _req: Request,
  identifier: string,
  type: LimiterType = "general"
) {
  let result;
  try {
    result = await LIMITERS[type].limit(identifier);
  } catch (error) {
    // Redis being down must not lock everyone out of the app.
    logger.error("Rate limiter unavailable", { error });
    return null;
  }
  const { success, limit, remaining, reset } = result;

  if (!success) {
    return NextResponse.json(
      { error: "Too many requests. Please slow down." },
      {
        status: 429,
        headers: {
          "X-RateLimit-Limit": limit.toString(),
          "X-RateLimit-Remaining": remaining.toString(),
          "X-RateLimit-Reset": reset.toString(),
        },
      }
    );
  }

  return null;
}