const SYMBOLS: Record<string, string> = { INR: "₹", USD: "$", EUR: "€" };

/** "INR 7785" (as the expenses API sends it) or a plain rupee number -> "₹7,785". */
export function formatMoney(amount: string | number): string {
  const [currency, value] =
    typeof amount === "number" ? ["INR", amount] : amount.split(" ");
  return `${SYMBOLS[currency] ?? `${currency} `}${Number(value).toLocaleString("en-IN")}`;
}
