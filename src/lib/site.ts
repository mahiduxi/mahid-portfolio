/**
 * Site-wide configuration. Single source of truth for identity, URLs and
 * the SITE_LIVE switch (PLAN.md section 7.1).
 */

/** True only on the production deployment with SITE_LIVE=true. Previews and local dev are never indexable. */
export const isLive =
  process.env.SITE_LIVE === "true" &&
  (process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production");

/** Vercel Web Analytics counts visits to the real site only, not previews, local runs or CI. */
export const countsVisits = process.env.VERCEL_ENV === "production";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl().replace(/\/$/, "");

export const site = {
  name: "Mahid Mia",
  jobTitle: "Product Designer",
  /** The one-line description used word for word everywhere (PLAN.md 7.4). */
  tagline: "Mahid Mia is a product designer specializing in SaaS and data-driven products.",
  heroLine: "Designing products that work for users and the business behind them.",
  /** Home intro, from the approved resume intro (src/content/resume.ts). */
  intro:
    "I’m a product designer who makes complex B2B SaaS and fintech products feel simple. I’ve spent 4+ years turning dense data, workflows and dashboards into clear decisions.",
  email: "mahid.uxi@gmail.com",
  portrait: {
    src: "/images/mahid-portrait-studio.webp",
    alt: "Mahid Mia wearing a navy shirt and giving a thumbs-up",
  },
  /** Small square photo beside the Home intro. */
  avatar: {
    src: "/images/mahid-avatar.webp",
    alt: "Mahid Mia, product designer, in a navy shirt",
  },
  /**
   * Mux playback ID of the showreel (Mux dashboard → Assets → your video → Playback ID).
   * Empty = "Showreel coming soon". Not secret. Can also be set with NEXT_PUBLIC_SHOWREEL_PLAYBACK_ID.
   */
  showreelPlaybackId: process.env.NEXT_PUBLIC_SHOWREEL_PLAYBACK_ID ?? "",
  social: {
    linkedin: "https://www.linkedin.com/in/mahidmia/",
    x: "https://x.com/mahidmia7",
    dribbble: "https://dribbble.com/mahiduxi",
  } satisfies Record<string, `https://${string}`>,
} as const;
