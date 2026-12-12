import { og } from "@/lib/og";

/** "M." monogram in ink with an accent dot — the hero's "Mahid." in miniature. */
export function brandMark(px: number, { rounded = true } = {}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: og.ink,
        borderRadius: rounded ? px * 0.22 : 0,
        color: "#ffffff",
        fontSize: px * 0.62,
        fontWeight: 600,
        letterSpacing: "-0.06em",
      }}
    >
      M<span style={{ color: og.accent }}>.</span>
    </div>
  );
}
