export const dynamic = 'force-dynamic'

import redis from "@/lib/Redis/redis";
import { NextResponse } from "next/server";

export async function GET() {
  // Debug helper: never reachable on the live site.
  if (process.env.NODE_ENV === "production")
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  await redis.set("ping", "pong");
  const val = await redis.get("ping");
  return NextResponse.json({ val }); 
}
