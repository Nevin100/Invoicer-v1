import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/ai-eval",
        "/clients",
        "/dashboard",
        "/expenses",
        "/invoices",
        "/profile",
        "/settings",
        "/upgrade",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
