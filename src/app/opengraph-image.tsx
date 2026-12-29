import { ImageResponse } from "next/og";
import { og, ogAvatar, ogFonts } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.jobTitle}`;
export const size = og.size;
export const contentType = "image/png";

/** First sentence of the Home intro: the whole intro is too small to read in an inbox preview. */
const sentence = site.intro.slice(0, site.intro.indexOf(". ") + 1);

/**
 * Splits the sentence into lines joined with non-breaking spaces. The image generator spaces
 * separate words unevenly, but draws a line without breaks as one piece, with even gaps.
 */
function toLines(text: string, maxLength: number) {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const longer = `${lines.at(-1)}\u00a0${word}`;
    if (lines.length > 0 && longer.length <= maxLength) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

/**
 * Default share image for every page without its own (1200×630), styled like the Home hero.
 * After changing it, update shareImageUpdated in lib/seo.ts.
 */
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px 60px",
        background: og.canvas,
        color: og.ink,
        fontFamily: "Hanken Grotesk",
        fontWeight: 500,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <img src={ogAvatar} alt="" width={124} height={124} style={{ borderRadius: 20 }} />
        <div style={{ display: "flex", flexDirection: "column", letterSpacing: "-0.02em" }}>
          <span style={{ fontSize: 34, lineHeight: 1.25, color: og.subtext }}>Hello</span>
          <span style={{ fontSize: 42, lineHeight: 1.2 }}>{"I’m\u00a0Mahid"}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontFamily: "Geist",
          fontWeight: 400,
          fontSize: 80,
          lineHeight: 1.08,
          letterSpacing: "-0.05em",
        }}
      >
        {toLines(sentence, 29).map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </div>,
    { ...size, fonts: ogFonts },
  );
}
