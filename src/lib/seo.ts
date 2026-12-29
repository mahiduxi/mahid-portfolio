import type { Metadata } from "next";
import { aboutBio, education } from "@/content/about";
import { resumeIntro } from "@/content/resume";
import { storyVideos } from "@/lib/case-study-story";
import type { CaseStudy } from "@/lib/case-studies";
import { site, siteUrl } from "@/lib/site";

/**
 * SEO helpers (PLAN.md section 7): page metadata and JSON-LD structured data.
 * Structured data describes the site to search engines and AI tools in a
 * machine-readable way: who Mahid is, what each page is, how pages relate.
 */

/** Absolute URL for a path on this site. */
export function absoluteUrl(path = "/") {
  return `${siteUrl}${path === "/" ? "" : path}`;
}

type PageMetaInput = {
  title?: string;
  /** Use the title exactly as written, without “— Mahid Mia” after it. */
  fullTitle?: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  /**
   * Share image (1200×630). Defaults to the site-wide one (app/opengraph-image.tsx).
   * Case studies pass their own.
   */
  image?: { url: string; alt: string };
};

/**
 * Inboxes and chat apps keep a share image for as long as its address stays the same.
 * Set this to the day app/opengraph-image.tsx changes, so they fetch the new one.
 */
const shareImageUpdated = "2026-12-29";

const defaultShareImage = {
  url: `/opengraph-image?v=${shareImageUpdated}`,
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.jobTitle}`,
};

/**
 * Title, description, canonical URL, Open Graph and X card for one page.
 * (Open Graph values in a layout aren't merged into pages, so every page sets its own.)
 */
export function pageMetadata({
  title,
  fullTitle: exactTitle,
  description,
  path,
  type = "website",
  image,
}: PageMetaInput): Metadata {
  const fullTitle =
    exactTitle ?? (title ? `${title} — ${site.name}` : `${site.name} — ${site.jobTitle}`);
  const images = [image ? { ...image, width: 1200, height: 630 } : defaultShareImage];
  return {
    ...(exactTitle ? { title: { absolute: exactTitle } } : title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images,
    },
  };
}

/** Real profile links only (placeholder homepages like https://x.com/ are left out). */
function profileLinks(): string[] {
  return Object.values(site.social).filter((url) => {
    try {
      return new URL(url).pathname.replace(/\/$/, "") !== "";
    } catch {
      return false;
    }
  });
}

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

export function personSchema() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    jobTitle: site.jobTitle,
    description: site.tagline,
    url: siteUrl,
    image: absoluteUrl(site.portrait.src),
    email: `mailto:${site.email}`,
    knowsAbout: [
      "Product design",
      "UX design",
      "UI design",
      "SaaS products",
      "Data-driven products",
      "Dashboards",
      "Design systems",
      "AI products",
      "Fintech",
    ],
    alumniOf: education
      .filter(({ title }) => title.startsWith("BBA"))
      .map(({ place }) => ({ "@type": "CollegeOrUniversity", name: place })),
    sameAs: profileLinks(),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: siteUrl,
    description: site.tagline,
    inLanguage: "en",
    publisher: { "@id": personId },
  };
}

/** Person + WebSite, on the Home page. */
export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [personSchema(), websiteNode()],
  };
}

export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/about"),
    name: `About ${site.name}`,
    description: aboutBio[0],
    isPartOf: { "@id": websiteId },
    mainEntity: personSchema(),
  };
}

/** Resume page: a web page about the same person, linked to the rest of the site. */
export function resumeSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/resume"),
    name: `Resume of ${site.name}`,
    description: resumeIntro,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: personSchema(),
  };
}

export function workListSchema(studies: CaseStudy[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: absoluteUrl("/work"),
    name: `Product design case studies by ${site.name}`,
    isPartOf: { "@id": websiteId },
    author: { "@id": personId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: studies.map((study, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/work/${study.slug}`),
        name: study.title,
      })),
    },
  };
}

export type CaseStudyVideo = {
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  durationSeconds?: number;
  uploadDate: string;
};

/** The cover film and every video in a published case study, with absolute URLs. */
export function caseStudyVideos(study: CaseStudy): CaseStudyVideo[] {
  const { story, cover } = study;
  if (!story?.publication) return [];
  // Search engines expect a time zone on video dates; publication dates are written in UTC+6.
  const uploadDate = `${story.publication.date}T00:00:00+06:00`;
  const videos = storyVideos(story).map(({ file, ...video }) => ({
    ...video,
    thumbnailUrl: absoluteUrl(`${file}-opening.jpg`),
    contentUrl: absoluteUrl(`${file}.mp4`),
    uploadDate,
  }));
  if (!cover.video) return videos;
  return [
    {
      name: `${study.client} case study: cover film`,
      description: cover.alt,
      thumbnailUrl: absoluteUrl(cover.image),
      contentUrl: absoluteUrl(cover.video),
      durationSeconds: story.coverDurationSeconds,
      uploadDate,
    },
    ...videos,
  ];
}

export function caseStudySchema(study: CaseStudy) {
  const url = absoluteUrl(`/work/${study.slug}`);
  const publication = study.story?.publication;
  const video = caseStudyVideos(study).map(({ durationSeconds, ...details }) => ({
    "@type": "VideoObject",
    ...details,
    ...(durationSeconds && { duration: `PT${durationSeconds}S` }),
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": publication ? "Article" : "CreativeWork",
        "@id": `${url}#case-study`,
        url,
        name: study.title,
        headline: study.title,
        description: study.summary,
        abstract: study.summary,
        image: absoluteUrl(study.cover.image),
        dateCreated: String(study.year),
        genre: "Product design case study",
        author: { "@type": "Person", "@id": personId, name: site.name, url: absoluteUrl("/about") },
        creativeWorkStatus: study.status,
        about: publication
          ? publication.aboutType === "SoftwareApplication"
            ? {
                "@type": "SoftwareApplication",
                name: study.client,
                url: publication.clientUrl,
                applicationCategory: publication.applicationCategory ?? "BusinessApplication",
                operatingSystem: "Web",
              }
            : { "@type": "Organization", name: study.client, url: publication.clientUrl }
          : study.client,
        ...(publication && {
          datePublished: publication.date,
          dateModified: publication.updated,
          mainEntityOfPage: url,
          publisher: { "@id": personId },
        }),
        inLanguage: "en",
        ...(video.length && { video }),
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
          { "@type": "ListItem", position: 3, name: study.client, item: url },
        ],
      },
    ],
  };
}
