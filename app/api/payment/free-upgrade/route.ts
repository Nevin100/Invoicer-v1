export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/database/db_connection";
import User from "@/lib/models/User.model";
import { getUserId } from "@/lib/helpers/getUserId";
import { getCouponDiscount } from "@/lib/payments/coupons";
import { proPlanFields, PRO_CREDITS } from "@/lib/payments/activatePro";
import { withRateLimit } from "@/lib/Redis/withRateLimit";
import { cache } from "@/lib/Redis/cache";
import logger from "@/lib/logger";

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rl = await withRateLimit(req, userId, "sensitive");
  if (rl) return rl;

  try {
    const { couponCode } = await req.json();
    if (getCouponDiscount(couponCode) !== 100) {
      logger.warn("Free upgrade attempt with invalid coupon", { userId });
      return NextResponse.json({ error: "Invalid coupon for free upgrade" }, { status: 403 });
    }

    await connectDB();
    // Check and claim in one query so parallel requests cannot both succeed.
    const upgraded = await User.findOneAndUpdate(
      { _id: userId, usedFreeCoupon: { $ne: true } },
      {
        $set: {
          ...proPlanFields(),
          usedFreeCoupon: true,
          freeCouponCode: couponCode.trim().toUpperCase(),
        },
      },
    );
    if (!upgraded)
      return NextResponse.json({ error: "Free upgrade coupon already used" }, { status: 403 });

    await cache.del(`user:${userId}`).catch(() => {});
    return NextResponse.json({ success: true, plan: "pro", credits: PRO_CREDITS });
  } catch (error) {
    logger.error("Free upgrade failed", { userId, error });
    return NextResponse.json({ error: "Upgrade failed" }, { status: 500 });
  }
}
