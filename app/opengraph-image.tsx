import { ImageResponse } from "next/og";

export const alt = "Invoicer: smart invoicing for freelancers and growing businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0f172a",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 48 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              background: "#4f46e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            i
          </div>
          Invoicer
        </div>
        <div style={{ display: "flex", fontSize: 88, lineHeight: 1.1, maxWidth: 960 }}>
          The premium way to get paid.
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#a5b4fc" }}>
          Invoices, clients, expenses and AI insights in one place
        </div>
      </div>
    ),
    size,
  );
}
