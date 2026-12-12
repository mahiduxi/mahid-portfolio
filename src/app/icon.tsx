import { ImageResponse } from "next/og";
import { brandMark } from "@/lib/brand-mark";
import { ogFonts } from "@/lib/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: "M." monogram (placeholder until there's a designed mark). */
export default function Icon() {
  return new ImageResponse(brandMark(64), { ...size, fonts: ogFonts });
}
