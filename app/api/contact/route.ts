export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/utils/validations";
import { escapeHtml } from "@/lib/helpers/escapeHtml";
import { getClientIp, withRateLimit } from "@/lib/Redis/withRateLimit";
import logger from "@/lib/logger";

export async function POST(req: NextRequest) {
  const rl = await withRateLimit(req, `contact:${getClientIp(req)}`, "auth");
  if (rl) return rl;

  const body = await req.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { error: parsed.error.errors[0]?.message ?? "Invalid message" },
      { status: 400 },
    );

  // Honeypot filled in: answer normally, send nothing.
  if (body.website) return NextResponse.json({ success: true });

  const to = process.env.CONTACT_EMAIL || process.env.EMAIL_USER;
  if (!to || !process.env.RESEND_API_KEY) {
    logger.error("Contact form is not configured");
    return NextResponse.json(
      { error: "The contact form is unavailable right now. Please try again later." },
      { status: 503 },
    );
  }

  const { name, email, message } = parsed.data;
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Invoicer Contact <invoices@nevinbali.me>",
      to,
      replyTo: email,
      subject: `Invoicer contact: ${name.replace(/[\r\n]+/g, " ")}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error("Contact message failed", { error });
    return NextResponse.json(
      { error: "Your message could not be sent. Please try again." },
      { status: 502 },
    );
  }
}
