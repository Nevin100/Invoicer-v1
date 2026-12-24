import connectDB from "@/lib/database/db_connection";
import User from "@/lib/models/User.model";
import { cache } from "@/lib/Redis/cache";

export const PRO_CREDITS = 1500;
const PLAN_DURATION_MS = 30 * 24 * 60 * 60 * 1000;

export function proPlanFields() {
  const now = Date.now();
  return {
    plan: "pro",
    credits: PRO_CREDITS,
    planActivatedAt: new Date(now),
    planExpiresAt: new Date(now + PLAN_DURATION_MS),
  };
}

/**
 * Activate Pro for a paid order, at most once per order. The browser callback and
 * the Razorpay webhook both call this, and either may arrive first or be repeated.
 * Returns false when the order was already applied.
 */
export async function activatePro(
  userId: string,
  orderId: string,
  paymentId: string,
): Promise<boolean> {
  await connectDB();
  const updated = await User.findOneAndUpdate(
    { _id: userId, processedOrderIds: { $ne: orderId } },
    {
      $set: { ...proPlanFields(), lastPaymentId: paymentId, lastOrderId: orderId },
      $addToSet: { processedOrderIds: orderId },
    },
  );
  if (updated) await cache.del(`user:${userId}`).catch(() => {});
  return Boolean(updated);
}
