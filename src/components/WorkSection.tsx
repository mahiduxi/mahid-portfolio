import { CaseStudyCard, ComingSoonCard } from "@/components/CaseStudyCard";
import type { CaseStudySummary } from "@/lib/case-studies";

type WorkSectionProps = {
  studies: CaseStudySummary[];
  /** The design shows no heading, so this one is for screen readers and search engines. */
  heading: string;
  /** h1 on the Work page, h2 on Home. */
  headingAs?: "h1" | "h2";
  className?: string;
};

/** Case study cards, two per row (Figma 677:126 on Home, 677:357 on Work). */
export function WorkSection({
  studies,
  heading,
  headingAs: Heading = "h2",
  className = "",
}: WorkSectionProps) {
  const cardHeadingLevel = Heading === "h1" ? 2 : 3;

  return (
    <section aria-labelledby="work-heading" className={`container-showcase ${className}`}>
      <Heading id="work-heading" className="sr-only">
        {heading}
      </Heading>
      <ul className="grid grid-cols-1 gap-x-5 gap-y-8.5 md:grid-cols-2">
        {studies.map((study, index) => (
          <li key={study.slug} className="min-w-0">
            <CaseStudyCard study={study} headingLevel={cardHeadingLevel} priority={index === 0} />
          </li>
        ))}
        <li className="min-w-0">
          <ComingSoonCard headingLevel={cardHeadingLevel} />
        </li>
      </ul>
    </section>
  );
}
