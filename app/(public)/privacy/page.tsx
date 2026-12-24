import Link from "next/link";
import InfoPage from "@/components/Home/InfoPage";
import { pageMetadata } from "@/lib/site";

const description =
  "What data Invoicer collects, why it is needed, which services process it, and how to have it corrected or deleted.";

export const metadata = pageMetadata("Privacy Policy", description, "/privacy");

const SECTIONS: { heading: string; body?: string; items?: string[] }[] = [
  {
    heading: "Information you give us",
    items: [
      "Account details: your name, email address and password. Passwords are stored only as a bcrypt hash. If you sign in with Google, we receive your name, email address and profile picture.",
      "Business profile: details you add about yourself, your company, goals and services.",
      "Payment details for your invoices: UPI ID, QR code or bank account details that you choose to save.",
      "Records you create: clients, invoices, expenses and AI reports.",
      "Messages you send through the contact form.",
    ],
  },
  {
    heading: "How we use it",
    items: [
      "To run your account and show your invoices, clients, expenses and reports.",
      "To email an invoice, including the payment details saved on it, to the client you choose.",
      "To generate an AI report when you ask for one.",
      "To process Pro plan payments and prevent abuse of the service.",
    ],
  },
  {
    heading: "Services that process data for us",
    items: [
      "Vercel hosts the app and provides page-view analytics.",
      "MongoDB stores account and business records, and Upstash provides caching and rate limiting.",
      "Resend delivers invoice emails and contact messages.",
      "Razorpay handles Pro plan payments. Card and bank details entered at checkout go to Razorpay, not to us.",
      "Groq generates AI reports from your profile, invoices, client names and expenses. Tavily receives your industry to look up market information.",
      "Google provides sign-in, if you use it.",
      "goqr.me (api.qrserver.com) creates the UPI QR code on an invoice from your UPI ID, business name and the invoice amount, unless you add your own QR code.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: "We use a sign-in cookie that lasts up to one day and, during Google sign-in, a short-lived security cookie. We do not use advertising cookies. Vercel Web Analytics counts page views without cookies.",
  },
  {
    heading: "Your clients' information",
    body: "When you add a client, make sure you are allowed to share their details with us. We use client information only to provide the features you use.",
  },
];

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      path="/privacy"
      intro="This page explains what Invoicer collects, why, and who processes it."
    >
      <p className="text-sm font-semibold text-slate-500 mb-10">Last updated: 24 December 2026</p>
      <div className="space-y-10">
        {SECTIONS.map(({ heading, body, items }) => (
          <section key={heading}>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">{heading}</h2>
            {body && <p className="text-slate-600 leading-relaxed">{body}</p>}
            {items && (
              <ul className="list-disc pl-5 space-y-2 text-slate-600 leading-relaxed">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
            Access, correction and deletion
          </h2>
          <p className="text-slate-600 leading-relaxed">
            You can edit your profile inside the app. To ask for a copy of your data, or to have
            your account deleted, use the{" "}
            <Link href="/contact" className="text-indigo-600 font-semibold underline underline-offset-4">
              contact form
            </Link>
            .
          </p>
        </section>
      </div>
    </InfoPage>
  );
}
