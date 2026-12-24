import type { Metadata } from "next";

/** Canonical public address. Not read from env: Docker/CI builds set NEXT_PUBLIC_APP_URL to localhost. */
export const SITE_URL = "https://invoicer.nevinbali.me";
export const SITE_NAME = "Invoicer";
export const SITE_DESCRIPTION =
  "Create, manage, and track professional invoices powered by AI. Built for freelancers, agencies, and growing businesses.";

/**
 * Metadata for a public page. A page's own openGraph replaces the root one
 * entirely, so the shared image has to be named here again.
 */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}
