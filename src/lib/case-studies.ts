import { isLive } from "@/lib/site";

/**
 * Case study summaries used by cards and lists.
 * TEMPORARY source: the three Figma dummies, all drafts. Phase 4 replaces this array
 * with MDX frontmatter (PLAN.md section 5) and keeps the same type.
 */
export type CaseStudyStatus = "Shipped" | "Concept" | "Handed Off";

export type CaseStudySummary = {
  slug: string;
  title: string;
  client: string;
  clientLogo: string;
  status: CaseStudyStatus;
  year: number;
  summary: string;
  cover: {
    image: string;
    width: number;
    height: number;
    alt: string;
    /** CSS object-position, to keep the important part of a portrait image in view. */
    focus?: string;
  };
  cardTint?: "panel" | "panel-light";
  order: number;
  draft: boolean;
};

const placeholderCaseStudies: CaseStudySummary[] = [
  {
    slug: "grove-analytics-workspace",
    title: "Six analytics dashboards merged into one workspace",
    client: "Grove",
    clientLogo: "/case-studies/_placeholder/grove-logo.svg",
    status: "Shipped",
    year: 2025,
    summary: "Placeholder case study from the Figma design.",
    cover: {
      image: "/case-studies/grove-analytics-workspace/cover.jpg",
      width: 736,
      height: 1313,
      alt: "Wooden cabin in a green alpine valley (placeholder image)",
      focus: "50% 39%",
    },
    order: 1,
    draft: true,
  },
  {
    slug: "lending-risk-interface",
    title: "A lending interface explains risk instead of hiding it",
    client: "Grove",
    clientLogo: "/case-studies/_placeholder/grove-logo.svg",
    status: "Concept",
    year: 2026,
    summary: "Placeholder case study from the Figma design.",
    cover: {
      image: "/case-studies/lending-risk-interface/cover.jpg",
      width: 1080,
      height: 1920,
      alt: "Ski lift over snowy mountains at sunset (placeholder image)",
      focus: "0% 38%",
    },
    order: 2,
    draft: true,
  },
  {
    slug: "fintech-payment-flow",
    title: "Fixing a fintech payment flow users kept abandoning",
    client: "Grove",
    clientLogo: "/case-studies/_placeholder/grove-logo.svg",
    status: "Handed Off",
    year: 2025,
    summary: "Placeholder case study from the Figma design.",
    cover: {
      image: "/case-studies/fintech-payment-flow/cover.jpg",
      width: 676,
      height: 1200,
      alt: "Airplane wing above pink sunset clouds (placeholder image)",
      focus: "50% 37%",
    },
    cardTint: "panel-light",
    order: 3,
    draft: true,
  },
];

/** Published case studies in display order. Drafts are included only while the site is not live. */
export function getCaseStudies(): CaseStudySummary[] {
  return placeholderCaseStudies
    .filter((study) => !isLive || !study.draft)
    .sort((a, b) => a.order - b.order);
}

export function getCaseStudy(slug: string): CaseStudySummary | undefined {
  return getCaseStudies().find((study) => study.slug === slug);
}
