import fs from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { apioneStory } from "@/content/case-studies/apione.story";
import { nicecloudStory } from "@/content/case-studies/nicecloud.story";
import { sumivyStory } from "@/content/case-studies/sumivy.story";
import { storyMarkdown, type CaseStudyStory } from "@/lib/case-study-story";
import { getMedia, type MediaInfo } from "@/lib/media";
import { isLive } from "@/lib/site";

/**
 * Case studies, loaded from src/content/case-studies/<slug>.mdx (PLAN.md section 5).
 * Frontmatter is validated when the site builds: a missing or wrong field stops the
 * build with a message naming the file and field, so a broken case study can't go live.
 * The MDX body is kept for the case study page (built once its design is final).
 */

export type CaseStudyStatus = "Shipped" | "Concept" | "Handed Off" | "Live prototype";
const STATUSES: CaseStudyStatus[] = ["Shipped", "Concept", "Handed Off", "Live prototype"];

export type CaseStudyCover = {
  image: string;
  alt: string;
  /** CSS object-position, to keep the important part of the image in view when cropped. */
  focus?: string;
  video?: string;
  videoWebm?: string;
  /** From src/content/media.json (npm run media). */
  width: number;
  height: number;
  blurDataURL?: string;
};

export type CaseStudySummary = {
  slug: string;
  title: string;
  client: string;
  /** Short line after the client name on the card. */
  cardLine?: string;
  clientLogo: string;
  status: CaseStudyStatus;
  year: number;
  role: string;
  timeline: string;
  platform: string;
  summary: string;
  outcomes: string[];
  cover: CaseStudyCover;
  cardCover?: CaseStudyCover;
  cardTint?: "panel" | "panel-light";
  order: number;
  draft: boolean;
};

export type CaseStudy = CaseStudySummary & {
  /** Case study text for the full-site text export. */
  body: string;
  story?: CaseStudyStory;
  seoTitle?: string;
};

const stories: Record<string, CaseStudyStory | undefined> = {
  apione: apioneStory,
  nicecloud: nicecloudStory,
  sumivy: sumivyStory,
};
const CONTENT_DIR = path.join(process.cwd(), "src/content/case-studies");
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

class ContentError extends Error {
  constructor(file: string, message: string) {
    super(`[case study] ${file}: ${message}`);
  }
}

function requireString(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new ContentError(file, `"${key}" is required and must be text.`);
  }
  return value.trim();
}

function optionalString(data: Record<string, unknown>, key: string, file: string) {
  const value = data[key];
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") throw new ContentError(file, `"${key}" must be text.`);
  return value.trim() || undefined;
}

// public/ isn't deployed with the server code on Vercel, so file checks only run while
// building or in local dev, never when a page is rendered on demand.
const CHECK_FILES =
  process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV === "development";

function requirePublicFile(src: string, key: string, file: string) {
  if (!CHECK_FILES) return;
  if (!src.startsWith("/")) {
    throw new ContentError(file, `"${key}" must start with "/" (a path inside public/).`);
  }
  // turbopackIgnore keeps public/ out of the server functions (see src/lib/og.tsx).
  if (!fs.existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public", src))) {
    throw new ContentError(file, `"${key}" points to public${src}, which doesn't exist.`);
  }
}

/** A card can provide its own framing while the case study uses the original cover. */
function parseCover(
  coverData: unknown,
  key: "cover" | "cardCover",
  fileName: string,
): CaseStudyCover {
  if (!coverData || typeof coverData !== "object") {
    throw new ContentError(fileName, `"${key}" is required (image and alt).`);
  }
  const cover = coverData as Record<string, unknown>;
  const context = `${fileName} → ${key}`;
  const image = requireString(cover, "image", context);
  requirePublicFile(image, `${key}.image`, fileName);
  const video = optionalString(cover, "video", context);
  const videoWebm = optionalString(cover, "videoWebm", context);
  if (video) requirePublicFile(video, `${key}.video`, fileName);
  if (videoWebm) requirePublicFile(videoWebm, `${key}.videoWebm`, fileName);

  const media: MediaInfo | undefined = getMedia(image);
  if (!media) {
    throw new ContentError(
      fileName,
      `no size recorded for ${image}. Run "npm run media" and commit src/content/media.json.`,
    );
  }

  return {
    image,
    alt: requireString(cover, "alt", context),
    focus: optionalString(cover, "focus", context),
    video,
    videoWebm,
    width: media.width,
    height: media.height,
    blurDataURL: media.blurDataURL,
  };
}

function parseCaseStudy(fileName: string): CaseStudy {
  const slug = fileName.replace(/\.mdx$/, "");
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new ContentError(fileName, "file name must be lowercase words separated by dashes.");
  }

  const raw = fs.readFileSync(path.join(CONTENT_DIR, fileName), "utf8");
  const match = FRONTMATTER.exec(raw);
  if (!match) throw new ContentError(fileName, "missing the --- frontmatter block at the top.");

  let data: Record<string, unknown>;
  try {
    data = (parseYaml(match[1]) ?? {}) as Record<string, unknown>;
  } catch (error) {
    throw new ContentError(fileName, `frontmatter is not valid YAML. ${(error as Error).message}`);
  }

  const status = requireString(data, "status", fileName);
  if (!STATUSES.includes(status as CaseStudyStatus)) {
    throw new ContentError(fileName, `"status" must be one of: ${STATUSES.join(", ")}.`);
  }

  const year = data.year;
  if (typeof year !== "number" || !Number.isInteger(year)) {
    throw new ContentError(fileName, `"year" must be a number like 2026.`);
  }
  const order = data.order;
  if (typeof order !== "number") throw new ContentError(fileName, `"order" must be a number.`);
  if (typeof data.draft !== "boolean") {
    throw new ContentError(fileName, `"draft" must be true or false.`);
  }

  const outcomes = data.outcomes ?? [];
  if (!Array.isArray(outcomes) || outcomes.some((o) => typeof o !== "string")) {
    throw new ContentError(fileName, `"outcomes" must be a list of text items.`);
  }

  const cardTint = optionalString(data, "cardTint", fileName);
  if (cardTint && cardTint !== "panel" && cardTint !== "panel-light") {
    throw new ContentError(fileName, `"cardTint" must be "panel" or "panel-light".`);
  }

  const clientLogo = requireString(data, "clientLogo", fileName);
  requirePublicFile(clientLogo, "clientLogo", fileName);
  const story = stories[slug];

  return {
    slug,
    title: requireString(data, "title", fileName),
    client: requireString(data, "client", fileName),
    cardLine: optionalString(data, "cardLine", fileName),
    clientLogo,
    status: status as CaseStudyStatus,
    year,
    role: requireString(data, "role", fileName),
    timeline: requireString(data, "timeline", fileName),
    platform: requireString(data, "platform", fileName),
    summary: requireString(data, "summary", fileName),
    outcomes: outcomes as string[],
    cover: parseCover(data.cover, "cover", fileName),
    cardCover:
      data.cardCover == null ? undefined : parseCover(data.cardCover, "cardCover", fileName),
    cardTint: cardTint as CaseStudySummary["cardTint"],
    order,
    draft: data.draft,
    body: story ? storyMarkdown(story) : match[2].trim(),
    story,
    seoTitle: optionalString(data, "seoTitle", fileName),
  };
}

// Read once per server process. Files starting with "_" (like _TEMPLATE.md) are ignored.
const allCaseStudies: CaseStudy[] = fs
  .readdirSync(CONTENT_DIR)
  .filter((name) => name.endsWith(".mdx") && !name.startsWith("_"))
  .map(parseCaseStudy)
  .sort((a, b) => a.order - b.order);

/** Published case studies in display order. Drafts are included only while the site is not live. */
export function getCaseStudies(): CaseStudy[] {
  return allCaseStudies.filter((study) => !isLive || !study.draft);
}

/** Finished case studies only: Home, Work and "next case study" never show placeholder drafts. */
export function getPortfolioCaseStudies(): CaseStudy[] {
  return getCaseStudies().filter(({ draft }) => !draft);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((study) => study.slug === slug);
}

/**
 * Params for generateStaticParams. Cache Components requires at least one entry, so when
 * nothing is published yet (all drafts on the live site) a placeholder slug is returned;
 * its page and share image simply 404.
 */
export function caseStudyParams(): { slug: string }[] {
  const params = getCaseStudies().map(({ slug }) => ({ slug }));
  return params.length > 0 ? params : [{ slug: "coming-soon" }];
}
