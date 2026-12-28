import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyArticle } from "@/components/CaseStudyArticle";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyParams, getCaseStudy } from "@/lib/case-studies";
import { caseStudySchema, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return caseStudyParams();
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: study.seoTitle ?? study.title,
    description: study.summary,
    path: `/work/${slug}`,
    type: "article",
    // The date makes social apps fetch the share image again after an update.
    image: {
      url: `/work/${slug}/opengraph-image?v=${study.story?.publication?.updated ?? study.year}`,
      alt: `${study.client} case study by ${site.name}: ${study.title}`,
    },
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  if (study.story) {
    return (
      <main id="main" className="flex-1 scroll-mt-20">
        <JsonLd data={caseStudySchema(study)} />
        <CaseStudyArticle study={study} story={study.story} />
      </main>
    );
  }

  return (
    <main id="main" className="container-page flex-1 py-section">
      <JsonLd data={caseStudySchema(study)} />
      <p className="text-ui text-ink/70">
        {study.client} – {study.status} • {study.year}
      </p>
      <h1 className="mt-2 max-w-reading text-case-title font-normal">{study.title}</h1>
      <p className="mt-4 text-body text-ink/70">
        The case study layout is built once its design is final.
      </p>
    </main>
  );
}
