import type { Metadata } from "next";
import { aboutBio } from "@/content/about";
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
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  /**
   * Share image. Defaults to the site-wide one (app/opengraph-image.tsx). Pass false when the
   * route has its own opengraph-image file (case studies), which then takes over.
   */
  image?: false;
};

const defaultShareImage = {
  url: "/opengraph-image",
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
  description,
  path,
  type = "website",
  image,
}: PageMetaInput): Metadata {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.jobTitle}`;
  const images = image === false ? undefined : [defaultShareImage];
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(images ? { images } : {}),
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
    image: absoluteUrl("/images/mahid-portrait.jpg"),
    email: `mailto:${site.email}`,
    knowsAbout: [
      "Product design",
      "UX design",
      "UI design",
      "SaaS products",
      "Data-driven products",
      "Dashboards",
      "Design systems",
    ],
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

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function workListSchema(studies: CaseStudy[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: absoluteUrl("/work"),
    name: `Work — ${site.name}`,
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

export function caseStudySchema(study: CaseStudy) {
  const url = absoluteUrl(`/work/${study.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        url,
        name: study.title,
        headline: study.title,
        description: study.summary,
        abstract: study.summary,
        image: absoluteUrl(study.cover.image),
        dateCreated: String(study.year),
        genre: "Product design case study",
        author: { "@type": "Person", "@id": personId, name: site.name, url: siteUrl },
        creativeWorkStatus: study.status,
        about: study.client,
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Work", item: absoluteUrl("/work") },
          { "@type": "ListItem", position: 3, name: study.title, item: url },
        ],
      },
    ],
  };
}
