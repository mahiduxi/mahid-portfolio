import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { LoopVideo } from "@/components/LoopVideo";
import type { CaseStudySummary } from "@/lib/case-studies";

type CaseStudyCardProps = {
  study: CaseStudySummary;
  /** Heading level for the title: 2 under the Work page's h1, 3 under a section h2. */
  headingLevel?: 2 | 3;
  /** Set on the first card so its image loads first (it's usually in the first screen). */
  priority?: boolean;
};

const frame =
  "relative isolate video-frame aspect-[11/8] overflow-hidden rounded-thumb bg-panel [--frame-radius:var(--radius-thumb)]";

/**
 * Case study card (Figma "Case Study 01", 677:128): cover film above one line of text.
 * The whole card is one link. A muted loop plays over the poster while the card is on screen.
 * Covers (cardCover) are exported at the card's own 11:8 shape.
 */
export function CaseStudyCard({ study, headingLevel = 3, priority = false }: CaseStudyCardProps) {
  const cover = study.cardCover ?? study.cover;

  return (
    <Link
      href={`/work/${study.slug}` as Route}
      data-cursor="view"
      className="group @container block min-w-0 rounded-thumb pressable motion-safe:active:scale-[0.99]"
    >
      <div className={frame}>
        <div
          data-settle={priority ? undefined : ""}
          className={`media-bleed ${priority ? "animate-settle" : ""}`}
        >
          <Image
            src={cover.image}
            alt={cover.alt}
            fill
            priority={priority}
            placeholder={cover.blurDataURL ? "blur" : "empty"}
            blurDataURL={cover.blurDataURL}
            sizes="(min-width: 1300px) 552px, (min-width: 768px) 46vw, 100vw"
            quality={90}
            className="object-cover"
            style={{ objectPosition: cover.focus ?? "50% 50%" }}
          />
          {cover.video && (
            <LoopVideo mp4={cover.video} webm={cover.videoWebm} focus={cover.focus} />
          )}
        </div>
      </div>
      <Caption
        headingLevel={headingLevel}
        name={study.client === "APIONE" ? "Apione" : study.client}
        line={study.cardLine ?? study.title}
        status={`${study.status} • ${study.year}`}
      />
    </Link>
  );
}

/** The slot for the next case study: same shape as a card, but not a link. */
export function ComingSoonCard({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  return (
    <div className="@container min-w-0">
      <div className={`${frame} grid place-items-center`}>
        <p aria-hidden="true" className="text-title font-normal text-subtext">
          Coming soon
        </p>
      </div>
      <Caption headingLevel={headingLevel} name="Next case study" status="Coming soon" />
    </div>
  );
}

type CaptionProps = { headingLevel: 2 | 3; name: string; line?: string; status: ReactNode };

/** "Apione – AI Models in One Account / Shipped • 2026": one line when it fits, two when it doesn't. */
function Caption({ headingLevel, name, line, status }: CaptionProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="mt-2.5 flex flex-col @min-[470px]:flex-row @min-[470px]:items-baseline @min-[470px]:gap-1.25">
      <Heading className="text-label leading-5.5 font-normal text-ink">
        {name}
        {line && (
          <span className="text-subtext transition-colors duration-150 ease-soft group-hover:text-ink">
            {" "}
            – {line}
          </span>
        )}
      </Heading>
      <p className="text-ui text-subtext">
        <span aria-hidden="true" className="mr-1.25 hidden font-medium @min-[470px]:inline">
          /
        </span>
        {status}
      </p>
    </div>
  );
}
