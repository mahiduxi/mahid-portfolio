import type { Metadata } from "next";
import Image from "next/image";
import { isResumeAvailable } from "@/content/resume";
import { requireMedia } from "@/lib/media";
import { site } from "@/lib/site";
import { ButtonPill } from "@/components/ButtonPill";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, pageMetadata, profilePageSchema } from "@/lib/seo";
import {
  aboutBio,
  aboutFaq,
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
    <main id="main" className="container-page flex-1 pt-10 pb-section sm:pt-14 lg:pt-17.5 lg:pb-35">
      <JsonLd data={profilePageSchema()} />
      <JsonLd data={faqSchema(aboutFaq)} />
      <div className="mx-auto max-w-reading">
        <h1 className="mx-auto max-w-[900px] text-center text-heading font-medium text-balance">
          {aboutStatement}
        </h1>

        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-card bg-canvas sm:aspect-[9/5] lg:mt-12.5">
          <Image
            src={site.portrait.src}
            placeholder="blur"
            blurDataURL={requireMedia(site.portrait.src).blurDataURL}
            alt={site.portrait.alt}
            fill
            priority
            sizes="(min-width: 1080px) 900px, 100vw"
            className="object-cover"
            style={{ objectPosition: "50% 51.47%" }}
          />
        </div>

        <section
          aria-labelledby="know-me"
          className="mt-12 grid gap-6 md:mt-12.5 md:grid-cols-[1fr_2fr] md:gap-0"
        >
          <h2 id="know-me" className="text-heading-md font-medium">
            Know me
          </h2>

          <div className="md:pt-1">
            <div className="flex flex-col gap-6 text-body text-ink">
              {aboutBio.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-10 sm:mt-15 sm:flex-row sm:justify-between sm:gap-6">
              <Timeline title="Experience" entries={experience} />
              <Timeline title="Education" entries={education} />
            </div>

            {isResumeAvailable && (
              <ButtonPill href="/resume" variant="dark" className="mt-12 w-40 sm:mt-13.5">
                Resume
              </ButtonPill>
            )}
          </div>
        </section>

        <section
          aria-labelledby="faq"
          className="mt-section grid gap-6 border-t border-line pt-12 md:grid-cols-[1fr_2fr] md:gap-0 md:pt-12.5"
        >
          <h2 id="faq" className="text-heading-md font-medium">
            FAQ
          </h2>
          <dl className="flex flex-col gap-8 md:pt-1">
            {aboutFaq.map(({ question, answer }) => (
              <div key={question} className="flex flex-col gap-2">
                <dt className="text-label font-semibold">{question}</dt>
                <dd className="text-body text-ink">{answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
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
