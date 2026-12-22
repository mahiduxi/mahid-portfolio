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
 * Tablet and desktop: matching media and text columns across all cards.
 * Mobile: media above the text panel.
 * The whole card is one link; the "View Case Study" pill is visual only.
 * With cover.video set, a muted loop plays over the poster while the card is on screen.
 */
export function CaseStudyCard({ study, headingLevel = 3, priority = false }: CaseStudyCardProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const panel = study.cardTint === "panel-light" ? "bg-panel-light" : "bg-panel";
  const isApione = study.slug === "apione";
  const isNiceCloud = study.slug === "nicecloud";
  const cover = study.cardCover ?? study.cover;

  return (
    <Link
      href={`/work/${study.slug}` as Route}
      data-card
      className={`group relative isolate flex min-w-0 video-frame flex-col overflow-hidden rounded-card pressable motion-safe:active:scale-[0.99] ${panel} md:grid md:grid-cols-[minmax(0,640fr)_minmax(0,620fr)]`}
    >
      <div className="relative aspect-[4/3] min-w-0 overflow-hidden bg-canvas sm:aspect-video md:aspect-auto md:before:block md:before:aspect-[32/27]">
        <div
          data-card-film
          // Priority card (top of Work, on screen at load): the film settles and the text rises
          // with the page (CSS). The image never fades, so it shows as early as possible.
          className={`media-bleed ${priority ? "load-settle" : ""} ${isNiceCloud ? "" : "transition-transform duration-400 ease-out group-hover:duration-600 motion-safe:group-hover:scale-[1.03]"}`}
        >
          <Image
            src={cover.image}
            alt={cover.alt}
            fill
            priority={priority}
            placeholder={cover.blurDataURL ? "blur" : "empty"}
            blurDataURL={cover.blurDataURL}
            sizes="(min-width: 1440px) 640px, (min-width: 768px) 47vw, 100vw"
            quality={90}
            className="object-cover"
            style={{ objectPosition: cover.focus ?? "50% 50%" }}
          />
          {cover.video && (
            <LoopVideo mp4={cover.video} webm={cover.videoWebm} focus={cover.focus} />
          )}
        </div>
      </div>

      <div
        data-card-text
        className={`flex min-w-0 flex-1 flex-col p-5 ${priority ? "load-rise [--delay:150ms]" : ""} sm:px-7 md:justify-center md:px-6 md:py-7 lg:py-10 lg:pl-10 xl:pl-15 ${isNiceCloud ? "xl:pr-6" : "xl:pr-12"}`}
      >
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink-soft md:size-9">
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
          <span className="text-label font-semibold text-ink md:text-title">
            {isApione ? "Apione" : study.client}
          </span>
        </div>

        <Heading
          className={`mt-3.5 text-heading-md font-medium text-balance text-ink md:mt-4 md:text-heading lg:mt-5.5 ${isNiceCloud ? "w-full" : "max-w-[485px]"}`}
        >
          {study.title}
        </Heading>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 md:mt-0 md:flex-col md:items-start md:gap-5 md:pt-5 lg:pt-7.5">
          <ButtonPill
            variant="light"
            aria-hidden="true"
            className="group-hover:bg-ink group-hover:text-white max-md:min-h-11 max-md:px-4 max-md:py-2"
          >
            View Case Study
          </ButtonPill>
          <p className="ml-auto text-caption text-ink lg:absolute lg:right-5 lg:bottom-4">
            {study.status} • {study.year}
          </p>
        </div>
      </div>
    </Link>
  );
}
