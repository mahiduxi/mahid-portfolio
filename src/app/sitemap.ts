import type { MetadataRoute } from "next";
import { resumePlaceholder } from "@/content/resume";
import { getCaseStudies } from "@/lib/case-studies";
import { absoluteUrl } from "@/lib/seo";
import { isLive } from "@/lib/site";

/** sitemap.xml — empty until launch (PLAN.md 7.1); then every page and published case study. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isLive) return [];

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/work"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.8 },
    ...(resumePlaceholder
      ? []
      : [{ url: absoluteUrl("/resume"), changeFrequency: "yearly" as const, priority: 0.6 }]),
  ];

  const caseStudies: MetadataRoute.Sitemap = getCaseStudies().map((study) => ({
    url: absoluteUrl(`/work/${study.slug}`),
    changeFrequency: "yearly",
    priority: 0.8,
    images: [absoluteUrl(study.cover.image)],
  }));

  return [...pages, ...caseStudies];
}
