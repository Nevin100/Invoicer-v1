"use client";

import { Analytics } from "@vercel/analytics/next";

/** Vercel Web Analytics, with record ids (e.g. /clients/profile?id=...) removed. */
export default function WebAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url);
        url.searchParams.delete("id");
        return { ...event, url: url.toString() };
      }}
    />
  );
}
