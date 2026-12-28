import type { MetadataRoute } from "next";
import { resumePlaceholder } from "@/content/resume";
import { getCaseStudies } from "@/lib/case-studies";
import { storyImages } from "@/lib/case-study-story";
import { absoluteUrl, caseStudyVideos } from "@/lib/seo";
import { isLive } from "@/lib/site";

/** Next.js writes sitemap text as is, so characters with a meaning in XML are escaped here. */
function xml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** The day the Home and Work pages themselves last changed. */
const LISTINGS_UPDATED = "2026-12-28";

/** sitemap.xml — empty until launch (PLAN.md 7.1); then every page and published case study. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isLive) return [];

  const studies = getCaseStudies();
  // Home and Work list the case studies, so they change whenever one does.
  const newest = [
    LISTINGS_UPDATED,
    ...studies.map(({ story }) => story?.publication?.updated ?? ""),
  ]
    .sort()
    .at(-1);
  const lastModified = { lastModified: newest };

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), ...lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/work"), ...lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about"), changeFrequency: "yearly", priority: 0.8 },
    ...(resumePlaceholder
      ? []
      : [{ url: absoluteUrl("/resume"), changeFrequency: "yearly" as const, priority: 0.6 }]),
  ];

  const caseStudies: MetadataRoute.Sitemap = studies.map((study) => ({
    url: absoluteUrl(`/work/${study.slug}`),
    changeFrequency: "yearly",
    priority: 0.8,
    ...(study.story?.publication && { lastModified: study.story.publication.updated }),
    images: [study.cover.image, ...(study.story ? storyImages(study.story) : [])].map((src) =>
      absoluteUrl(src),
    ),
    videos: caseStudyVideos(study).map((video) => ({
      title: xml(video.name),
      description: xml(video.description),
      thumbnail_loc: video.thumbnailUrl,
      content_loc: video.contentUrl,
      ...(video.durationSeconds && { duration: Math.round(video.durationSeconds) }),
      publication_date: video.uploadDate,
    })),
  }));

  return [...pages, ...caseStudies];
}
