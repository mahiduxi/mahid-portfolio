import { ImageResponse } from "next/og";
import { og, ogFonts } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.jobTitle}`;
export const size = og.size;
export const contentType = "image/png";

/** Default share image for every page without its own (1200×630). */
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: og.canvas,
        color: og.ink,
        fontFamily: "Hanken Grotesk",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 500 }}
      >
        <div style={{ width: 14, height: 14, borderRadius: 999, background: og.accent }} />
        {site.name}
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 76,
          fontWeight: 600,
          lineHeight: 1.02,
          letterSpacing: "-0.045em",
          maxWidth: 980,
        }}
      >
        {site.heroLine}
      </div>

      <div
        style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 500 }}
      >
        <span style={{ color: og.subtext }}>Product Designer · SaaS & data-driven products</span>
        <span style={{ color: og.ink }}>{site.email}</span>
      </div>
    </div>,
    { ...size, fonts: ogFonts },
  );
}
