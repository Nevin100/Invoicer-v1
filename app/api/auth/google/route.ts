import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { withRateLimit } from "@/lib/Redis/withRateLimit";
import  logger from "@/lib/logger";

export async function GET(req: NextRequest) {
  logger.info("Received Google OAuth request");
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "anonymous";
  const rl = await withRateLimit(req, ip, "sensitive");
  if (rl) return rl;

  // Echoed back by Google and compared in the callback, to block login CSRF.
  const state = crypto.randomBytes(32).toString("hex");

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
  });

  const response = NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params}`
  );
  response.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 10,
    path: "/api/auth/google",
  });
  return response;
}