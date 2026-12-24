function parseCoupons(): Map<string, number> {
  const coupons = new Map<string, number>();
  for (const entry of (process.env.INVOICER_COUPONS || "").split(",")) {
    const [code, discount] = entry.trim().split(":");
    const percent = parseInt(discount, 10);
    if (code && percent > 0 && percent <= 100) coupons.set(code.toUpperCase(), percent);
  }
  return coupons;
}

/** Discount percentage for a coupon code, or undefined when it is not valid. */
export function getCouponDiscount(code: unknown): number | undefined {
  if (typeof code !== "string") return undefined;
  return parseCoupons().get(code.trim().toUpperCase());
}
