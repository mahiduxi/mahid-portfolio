import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Shared pieces for generated share images (Open Graph / X cards).
 * Colors mirror the tokens in globals.css (images can't read CSS variables).
 */
export const og = {
  size: { width: 1200, height: 630 },
  canvas: "#fafafa",
  ink: "#2a2a2a",
  subtext: "#6b7079",
  accent: "#ea3804",
  panel: "#edebe6",
  panelLight: "#f2f0ea",
} as const;

const fontDir = join(process.cwd(), "src/assets/fonts");
const [medium, semibold, geist, avatar] = await Promise.all([
  readFile(join(fontDir, "HankenGrotesk-500.ttf")),
  readFile(join(fontDir, "HankenGrotesk-600.ttf")),
  readFile(join(fontDir, "Geist-400.ttf")),
  readFile(join(process.cwd(), "src/assets/images/mahid-avatar.jpg")),
]);

export const ogFonts = [
  { name: "Hanken Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
  { name: "Hanken Grotesk", data: semibold, weight: 600 as const, style: "normal" as const },
  { name: "Geist", data: geist, weight: 400 as const, style: "normal" as const },
];

/** The Home photo as a JPG (generated images can't draw WebP). Replace it when site.avatar changes. */
export const ogAvatar = `data:image/jpeg;base64,${avatar.toString("base64")}`;

/**
 * Reads an image from public/ as a data URL so it can be drawn into a generated image.
 * Synchronous on purpose: Next.js can then prebuild the image at build time.
 */
export function publicImageDataUrl(src: string) {
  const ext = src.split(".").pop()?.toLowerCase();
  const type = ext === "png" ? "image/png" : ext === "svg" ? "image/svg+xml" : "image/jpeg";
  // turbopackIgnore: these images are only read while building. Without it, every file in
  // public/ (videos included) is packed into each server function on Vercel.
  const data = readFileSync(join(/* turbopackIgnore: true */ process.cwd(), "public", src));
  return `data:${type};base64,${data.toString("base64")}`;
}
