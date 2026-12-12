import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudies, getCaseStudy } from "@/lib/case-studies";

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/work/${slug}` },
  };
}

/** Placeholder — the case study template is built in Phase 3. */
export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <main id="main" className="container-page flex-1 py-section">
      <p className="text-ui text-ink/70">
        {study.client} – {study.status} • {study.year}
      </p>
      <h1 className="mt-2 max-w-reading text-heading font-medium">{study.title}</h1>
      <p className="mt-4 text-body text-ink/70">The case study template is built in Phase 3.</p>
    </main>
  );
}
