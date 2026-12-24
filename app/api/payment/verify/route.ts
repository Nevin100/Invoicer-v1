export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { getUserId } from "@/lib/helpers/getUserId";
import { safeEqual } from "@/lib/helpers/safeEqual";
import { activatePro, PRO_CREDITS } from "@/lib/payments/activatePro";
import { withRateLimit } from "@/lib/Redis/withRateLimit";
import logger from "@/lib/logger";

// Checkout calls this right after payment; anything older is a replay.
const MAX_ORDER_AGE_SECONDS = 24 * 60 * 60;

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rl = await withRateLimit(req, userId, "sensitive");
  if (rl) return rl;

  try {
    const { orderId, paymentId, signature } = await req.json();
    if (typeof orderId !== "string" || typeof paymentId !== "string")
      return NextResponse.json({ error: "Invalid payment details" }, { status: 400 });

    const expectedSig = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    if (!safeEqual(expectedSig, signature)) {
      logger.warn("Invalid payment signature", { userId, orderId });
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // The signature proves the payment is real, not whose it is.
    const razorpay = new Razorpay({
      key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });
    const order = await razorpay.orders.fetch(orderId);
    const ageSeconds = Date.now() / 1000 - Number(order.created_at);

    if (
      order.notes?.userId !== userId ||
      order.notes?.plan !== "pro" ||
      ageSeconds > MAX_ORDER_AGE_SECONDS
    ) {
      logger.warn("Payment order rejected", { userId, orderId });
      return NextResponse.json({ error: "Invalid payment order" }, { status: 403 });
    }

    await activatePro(userId, orderId, paymentId);
    return NextResponse.json({ success: true, plan: "pro", credits: PRO_CREDITS });
  } catch (error) {
    logger.error("Payment verification failed", { userId, error });
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 });
  }
}
