import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { ButtonPill } from "@/components/ButtonPill";
import { LoopVideo } from "@/components/LoopVideo";
import type { CaseStudySummary } from "@/lib/case-studies";

type CaseStudyCardProps = {
  study: CaseStudySummary;
  /** Heading level for the title: 3 under a section h2 (Home, Work), 2 elsewhere. */
  headingLevel?: 2 | 3;
  /** Set on the first card so its image loads first (it's usually in the first screen). */
  priority?: boolean;
};

/**
 * Case study card (Figma "The work" → 1/2/3, 462:2234).
 * Desktop (≥1024px): 1260×540; media on the left 640px, flat panel on the right.
 * Mobile: media on top, panel below. NiceCloud uses the cover’s native aspect ratio.
 * The whole card is one link; the "View Case Study" pill is visual only.
 * With cover.video set, a muted loop plays over the poster while the card is on screen.
 */
export function CaseStudyCard({ study, headingLevel = 3, priority = false }: CaseStudyCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const panel = study.cardTint === "panel-light" ? "bg-panel-light" : "bg-panel";
  const isApione = study.slug === "apione";
  const isNiceCloud = study.slug === "nicecloud";

  return (
    <Link
      href={`/work/${study.slug}` as Route}
      className={`group relative isolate flex flex-col overflow-hidden rounded-card pressable motion-safe:active:scale-[0.99] ${panel} lg:grid ${isNiceCloud ? "lg:grid-cols-[minmax(0,640fr)_minmax(32rem,620fr)]" : "lg:aspect-[7/3] lg:grid-cols-[640fr_620fr]"}`}
    >
      <div
        className={
          isNiceCloud
            ? "relative w-full self-start overflow-hidden"
            : "relative aspect-[4/3] overflow-hidden bg-canvas lg:aspect-auto lg:h-full"
        }
        style={
          isNiceCloud ? { aspectRatio: `${study.cover.width} / ${study.cover.height}` } : undefined
        }
      >
        <div
          className={`absolute inset-0 ${isNiceCloud ? "" : "transition-transform duration-400 ease-out group-hover:duration-600 motion-safe:group-hover:scale-[1.03]"}`}
        >
          <Image
            src={study.cover.image}
            alt={study.cover.alt}
            fill
            priority={priority}
            placeholder={study.cover.blurDataURL ? "blur" : "empty"}
            blurDataURL={study.cover.blurDataURL}
            sizes="(min-width: 1440px) 640px, (min-width: 1024px) 45vw, 100vw"
            className={isNiceCloud ? "object-contain" : "object-cover"}
            style={{ objectPosition: study.cover.focus ?? "50% 50%" }}
          />
          {study.cover.video && (
            <LoopVideo
              mp4={study.cover.video}
              webm={study.cover.videoWebm}
              focus={study.cover.focus}
              fit={isNiceCloud ? "contain" : "cover"}
            />
          )}
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col justify-center px-6 pt-7 pb-5 sm:px-10 sm:pt-10 ${isNiceCloud ? "lg:py-4 lg:pr-6 lg:pl-8 xl:py-6 xl:pl-15" : "lg:py-10 lg:pr-12 lg:pl-15"}`}
      >
        <div className="flex flex-col gap-5.5">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink-soft">
              {/* Decorative: the client name is printed next to it. */}
              <Image
                src={study.clientLogo}
                alt=""
                width={isApione ? 12 : 17}
                height={17}
                className={isApione ? "h-4.25 w-auto" : "h-auto max-h-6 w-auto max-w-5"}
                unoptimized
              />
            </span>
            <span className={`${isApione ? "text-label" : "text-title"} font-bold text-ink`}>
              {isApione ? "Apione" : study.client}
            </span>
          </div>

          <div className="flex flex-col items-start gap-7.5">
            <Heading
              className={`text-heading font-medium text-balance text-ink ${isNiceCloud ? "w-full" : "max-w-[485px]"}`}
            >
              {study.title}
            </Heading>
            <ButtonPill
              variant="light"
              aria-hidden="true"
              className="group-hover:bg-ink group-hover:text-white"
            >
              View Case Study
            </ButtonPill>
          </div>
        </div>

        <p className="mt-8 self-end text-caption text-ink lg:absolute lg:right-5 lg:bottom-4 lg:mt-0">
          {study.status} • {study.year}
        </p>
      </div>
    </Link>
  );
}
