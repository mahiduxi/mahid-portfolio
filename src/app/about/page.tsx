import type { Metadata } from "next";
import Image from "next/image";
import { isResumeAvailable } from "@/content/resume";
import { requireMedia } from "@/lib/media";
import { site } from "@/lib/site";
import { ButtonPill } from "@/components/ButtonPill";
import { JsonLd } from "@/components/JsonLd";
import { ScrollMotion } from "@/components/ScrollMotion";
import { pageMetadata, profilePageSchema } from "@/lib/seo";
import {
  aboutBio,
  aboutStatement,
  education,
  experience,
  type TimelineEntry,
} from "@/content/about";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: aboutStatement,
  path: "/about",
  type: "profile",
});

/**
 * About (Figma "About me", 190:246). 900px column: centered statement, photo,
 * then "Know me" label on the left (300px) with bio and timeline on the right (600px).
 * Mobile: single column, labels above content.
 */
export default function AboutPage() {
  return (
    <main id="main" className="container-page flex-1 pt-8 pb-section sm:pt-14 lg:pt-17.5">
      <JsonLd data={profilePageSchema()} />
      <div className="mx-auto max-w-reading">
        <h1
          data-split
          className="mx-auto max-w-[900px] text-center text-heading-md font-medium text-balance sm:text-heading"
        >
          {aboutStatement}
        </h1>

        <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-card bg-canvas sm:mt-8 sm:aspect-[9/5] lg:mt-12.5">
          <Image
            src={site.portrait.src}
            placeholder="blur"
            blurDataURL={requireMedia(site.portrait.src).blurDataURL}
            alt={site.portrait.alt}
            fill
            priority
            sizes="(min-width: 1080px) 900px, 100vw"
            className="load-settle object-cover"
            style={{ objectPosition: "50% 51.47%" }}
          />
        </div>

        <section
          aria-labelledby="know-me"
          className="mt-9 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 lg:mt-12.5 lg:grid-cols-[1fr_2fr] lg:gap-0"
        >
          <h2 id="know-me" data-reveal className="text-heading-md font-medium">
            Know me
          </h2>

          <div className="min-w-0 lg:pt-1">
            <div
              data-reveal
              data-reveal-delay="0.08"
              className="flex flex-col gap-4 text-body text-ink sm:gap-6"
            >
              {aboutBio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div
              data-reveal="stagger"
              className="mt-9 flex flex-col gap-8 sm:mt-15 sm:flex-row sm:justify-between sm:gap-6"
            >
              <Timeline title="Experience" entries={experience} />
              <Timeline title="Education" entries={education} />
            </div>

            {isResumeAvailable && (
              <div data-reveal>
                <ButtonPill
                  href="/resume"
                  target="_blank"
                  rel="noopener"
                  variant="dark"
                  className="mt-12 w-40 sm:mt-13.5"
                >
                  Resume
                  <span className="sr-only"> (opens in a new tab)</span>
                </ButtonPill>
              </div>
            )}
          </div>
        </section>
      </div>
      <ScrollMotion />
    </main>
  );
}

function Timeline({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <section aria-label={title} className="flex flex-col gap-3.5">
      <h3 className="text-label font-semibold">{title}</h3>
      <ul className="flex flex-col gap-4">
        {entries.map((entry) => (
          <li key={`${entry.title}-${entry.years}`} className="flex flex-col text-body">
            <span className="font-medium">{entry.title}</span>
            <span>{entry.place}</span>
            <span>{entry.years}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
