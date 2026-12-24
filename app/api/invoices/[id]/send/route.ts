export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/database/db_connection";
import Invoice from "@/lib/models/Invoice.model";
import { getUserId } from "@/lib/helpers/getUserId";
import { invoiceEmailHTML } from "@/lib/emails/InvoiceEmail";
import { cache } from "@/lib/Redis/cache";
import { CacheKeys } from "@/lib/Redis/cacheKeys";
import { withRateLimit } from "@/lib/Redis/withRateLimit";
import { Resend } from "resend";
import logger from "@/lib/logger";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    logger.info("Attempting to send invoice", { invoiceId: id });
    await connectDB();
    const userId = await getUserId();

    if (!userId)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const rl = await withRateLimit(req, userId, "sensitive");
    if (rl) return rl;

    const invoice = await Invoice.findOne({ _id: id, user: userId }).populate(
      "client", "clientName email phone address",
    );

    if (!invoice)
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });

    if (!invoice.client?.email)
      return NextResponse.json({ error: "Client has no email address" }, { status: 400 });

    const body = await req.json().catch(() => ({}));
    // Goes into the From header: drop characters that could change the address.
    const businessName =
      String(body.businessName || "").replace(/[<>"@,;:\\\r\n]/g, "").trim().slice(0, 80) ||
      "Your Business";

    // ✅ No Razorpay — user ke payment details se UPI QR banao
    const pd = invoice.paymentDetails;

    let upiQrUrl: string | null = null;
    if (pd?.qrCode) {
      upiQrUrl = pd.qrCode;
    } else if (pd?.upiId) {
      const upiString = `upi://pay?pa=${pd.upiId}&pn=${encodeURIComponent(businessName)}&am=${invoice.totalAmount}&cu=INR`;
      upiQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(upiString)}&margin=10`;
    }

    const html = invoiceEmailHTML({
      invoiceNumber: invoice.invoiceNumber,
      clientName:    invoice.client.clientName,
      totalAmount:   invoice.totalAmount,
      dueDate:       new Date(invoice.dueDate).toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric",
      }),
      fromBusiness:  businessName,
      accentColor:   invoice.accentColor || "#0f0f0f",
      items: invoice.items.map((item: any) => ({
        name:     item.name     || "Unnamed Item",
        quantity: item.quantity ?? 1,
        rate:     item.rate     ?? 0,
        amount:   item.amount   ?? (item.quantity ?? 1) * (item.rate ?? 0),
      })),
      paymentDetails: pd ? {
        preferredMethod: pd.preferredMethod,
        upiId:           pd.upiId       || null,
        upiQrUrl:        upiQrUrl       || null,
        accountName:     pd.accountName || null,
        accountNo:       pd.accountNo   || null,
        ifsc:            pd.ifsc        || null,
        bankName:        pd.bankName    || null,
        branchName:      pd.branchName  || null,
      } : null,
    });

    const { error: resendError } = await resend.emails.send({
      from:    `${businessName} <invoices@nevinbali.me>`,
      to:      invoice.client.email,
      subject: `Invoice #${invoice.invoiceNumber} — ₹${invoice.totalAmount.toLocaleString("en-IN")} due ${new Date(invoice.dueDate).toLocaleDateString("en-IN")}`,
      html,
    });

    if (resendError) {
      logger.error("Resend failed", { resendError, invoiceId: id });
      return NextResponse.json({ error: "Email delivery failed" }, { status: 500 });
    }

    // ✅ Status Sent — no paymentLink
    await Invoice.findByIdAndUpdate(id, {
      status: "Sent",
      sentAt: new Date(),
    });

    await Promise.all([
      cache.del(CacheKeys.invoices(userId)),
      cache.del(CacheKeys.invoice(userId, id)),
      cache.del(CacheKeys.analytics(userId)),
    ]);

    logger.info("Invoice sent successfully", { invoiceId: id, userId, to: invoice.client.email });
    return NextResponse.json({ success: true });

  } catch (error) {
    logger.error("Invoice send failed", {
      invoiceId: id,
      ...(error instanceof Error
        ? { errorMessage: error.message, errorName: error.name }
        : { errorRaw: String(error) }),
    });
    return NextResponse.json({ error: "Failed to send invoice" }, { status: 500 });
  }
}