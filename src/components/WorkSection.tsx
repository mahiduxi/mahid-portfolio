import type { ReactNode } from "react";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import type { CaseStudySummary } from "@/lib/case-studies";

type WorkSectionProps = {
  studies: CaseStudySummary[];
  /** h1 on the Work page, h2 on Home. */
  headingAs?: "h1" | "h2";
  /** Optional note on the right of the heading (Work page: "Enjoy a showreel below! ✨"). */
  aside?: ReactNode;
  /** Load the first card's image first (true when the section is near the top of the page). */
  priorityFirst?: boolean;
  className?: string;
};

/** "The work" heading + case study cards (Figma 190:168 on Home, 190:405 on Work). */
export function WorkSection({
  studies,
  headingAs = "h2",
  aside,
  priorityFirst = false,
  className = "",
}: WorkSectionProps) {
  const Heading = headingAs;
  const cardHeadingLevel = headingAs === "h1" ? 2 : 3;

  return (
    <section aria-labelledby="work-heading" className={`container-page ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <Heading
          id="work-heading"
          data-split
          className="text-heading-lg leading-[1.04] font-semibold"
        >
          The work
        </Heading>
        {aside && <p className="load-rise pb-1 text-body text-ink/70 [--delay:200ms]">{aside}</p>}
      </div>

      {studies.length > 0 ? (
        <ul className="mt-5 grid auto-rows-fr gap-4 sm:mt-7.5 sm:gap-7.5">
          {studies.map((study, index) => (
            <li key={study.slug} className="grid">
              <CaseStudyCard
                study={study}
                headingLevel={cardHeadingLevel}
                priority={priorityFirst && index === 0}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-body text-ink/70">New case studies are on the way.</p>
      )}
    </section>
  );
}
