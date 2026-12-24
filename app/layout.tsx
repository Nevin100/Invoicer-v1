import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import ReduxProvider from "@/lib/redux/ReduxProvider";
import "./globals.css";
import AuthProvider from "@/lib/redux/AuthProvider";
import {Toaster} from "react-hot-toast";
import WebAnalytics from "@/components/WebAnalytics";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Only these weights: heavier classes (font-black) are designed to render at 700.
const archivo = Archivo({ weight: ["400", "600", "700"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Invoicer — Smart Invoicing for Everyone",
    template: "%s | Invoicer",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["invoice", "invoicing", "AI invoice", "billing", "SaaS"],
  authors: [{ name: "Nevin Bali", url: "https://www.nevinbali.me" }],
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "Invoicer — Smart Invoicing for Modern Teams",
    description: "AI-powered invoicing platform for modern businesses.",
    type: "website",
    siteName: SITE_NAME,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Set GOOGLE_SITE_VERIFICATION in Vercel to verify the site in Search Console.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={archivo.className}>
        <Toaster />
        <ReduxProvider>
          <AuthProvider>{children}</AuthProvider>
        </ReduxProvider>
        <WebAnalytics />
      </body>
    </html>
  );
}
