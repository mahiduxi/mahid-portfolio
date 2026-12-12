import { ImageResponse } from "next/og";
import { brandMark } from "@/lib/brand-mark";
import { ogFonts } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon on iPhone/iPad. */
export default function AppleIcon() {
  return new ImageResponse(brandMark(180, { rounded: false }), { ...size, fonts: ogFonts });
}
