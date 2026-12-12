import { ImageResponse } from "next/og";
import { caseStudyParams, getCaseStudy } from "@/lib/case-studies";
import { og, ogFonts, publicImageDataUrl } from "@/lib/og";
import { site } from "@/lib/site";

export const alt = "Case study by Mahid Mia";
export const size = og.size;
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudyParams();
}

/** Share image for a case study, styled like its card: cover on the left, panel on the right. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return new Response("Not found", { status: 404 });
  }

  const cover = publicImageDataUrl(study.cover.image);
  if (study.story?.publication?.shareCover) {
    return new ImageResponse(
      <img
        src={cover}
        alt={study.cover.alt}
        width={size.width}
        height={size.height}
        style={{ objectFit: "cover" }}
      />,
      size,
    );
  }
  const logo = publicImageDataUrl(study.clientLogo);
  const panel = study.cardTint === "panel-light" ? og.panelLight : og.panel;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: panel,
        color: og.ink,
        fontFamily: "Hanken Grotesk",
      }}
    >
      {}
      <img
        src={cover}
        alt=""
        width={540}
        height={630}
        style={{
          width: 540,
          height: 630,
          objectFit: "cover",
          objectPosition: study.cover.focus ?? "50% 50%",
        }}
      />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 64px 56px",
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, fontWeight: 600 }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 999,
              background: "rgba(42,42,42,0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={logo} alt="" width={26} height={26} />
          </div>
          {study.client}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 56,
            fontWeight: 500,
            lineHeight: 1.06,
            letterSpacing: "-0.045em",
          }}
        >
          {study.title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            fontWeight: 500,
          }}
        >
          <span>{site.name}</span>
          <span style={{ color: og.subtext }}>
            {study.status} · {study.year}
          </span>
        </div>
      </div>
    </div>,
    { ...size, fonts: ogFonts },
  );
}
