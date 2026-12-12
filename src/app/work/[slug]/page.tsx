import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { caseStudyParams, getCaseStudy } from "@/lib/case-studies";
import { caseStudySchema, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudyParams();
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return pageMetadata({
    title: study.title,
    description: study.summary,
    path: `/work/${slug}`,
    type: "article",
    image: false,
  });
}

/** Placeholder — the case study layout is built once its design is final. */
export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <main id="main" className="container-page flex-1 py-section">
      <JsonLd data={caseStudySchema(study)} />
      <p className="text-ui text-ink/70">
        {study.client} – {study.status} • {study.year}
      </p>
      <h1 className="mt-2 max-w-reading text-heading font-medium">{study.title}</h1>
      <p className="mt-4 text-body text-ink/70">
        The case study layout is built once its design is final.
      </p>
    </main>
  );
}
