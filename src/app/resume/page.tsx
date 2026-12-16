import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { buttonPillClasses } from "@/components/ButtonPill";
import { PrintButton } from "@/components/PrintButton";
import {
  isResumeAvailable,
  resumeEducation,
  resumeExperience,
  resumeIntro,
  resumePlaceholder,
  resumeSkills,
  resumeTools,
} from "@/content/resume";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description: `Resume of ${site.name}, ${site.jobTitle}: experience, skills, tools and education.`,
  path: "/resume",
});

/**
 * Resume (Figma "Resume" page, 572:438), adapted to the site:
 * header with contact details, intro, then sections with a label column and a content column.
 * Prints cleanly (nav and footer are hidden in print).
 */
export default function ResumePage() {
  if (!isResumeAvailable) notFound();

  const contacts = [
    { label: "Portfolio", value: "mahidmia.com", href: "/" },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/mahidmia",
      href: "https://www.linkedin.com/in/mahidmia/",
    },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <main id="main" className="container-page flex-1 pt-10 pb-section sm:pt-14 lg:pt-20 print:py-0">
      <div className="mx-auto max-w-reading">
        {resumePlaceholder && (
          <p className="mb-8 rounded-control bg-ink-soft px-4 py-3 text-button text-ink print:hidden">
            Placeholder: this resume text comes from the Figma template and still needs your real
            experience.
          </p>
        )}

        <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-heading-lg font-semibold">{site.name}</h1>
            <p className="mt-2 text-label font-medium text-ink/75">{site.jobTitle}</p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-ui">
            {contacts.map(({ label, value, href }) => (
              <div key={label} className="contents">
                <dt className="text-ink/75">{label}</dt>
                <dd>
                  <a href={href} className="underline-offset-4 hover:underline">
                    {value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mt-6 flex print:hidden">
          {resumePlaceholder ? (
            <PrintButton />
          ) : (
            <a href="/Mahid-Mia-Resume.pdf" download className={buttonPillClasses()}>
              Download PDF
            </a>
          )}
        </div>

        <p className="mt-8 max-w-[720px] text-body text-ink">{resumeIntro}</p>

        <ResumeSection title="Experience">
          <ul className="flex flex-col gap-8">
            {resumeExperience.map((job) => (
              <li key={`${job.title}-${job.dates}`}>
                <EntryHeader title={job.title} meta={job.dates} />
                <p className="text-body text-ink/75">{job.company}</p>
                <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-body text-ink marker:text-ink/50">
                  {job.highlights.map((highlight) => (
                    <li key={highlight.slice(0, 32)}>{highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title="Skills">
          <div className="grid gap-6 sm:grid-cols-3">
            {resumeSkills.map(({ group, items }) => (
              <div key={group}>
                <h3 className="text-body font-semibold">{group}</h3>
                <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-body marker:text-ink/50">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Tools">
          <ul className="grid grid-flow-col grid-cols-3 grid-rows-3 gap-x-3 gap-y-1 text-body sm:gap-x-6">
            {resumeTools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </ResumeSection>

        <ResumeSection title="Education">
          <ul className="flex flex-col gap-5">
            {resumeEducation.map((entry) => (
              <li key={entry.qualification}>
                <EntryHeader title={entry.qualification} meta={entry.dates} />
                <p className="text-body text-ink/75">{entry.institution}</p>
              </li>
            ))}
          </ul>
        </ResumeSection>
      </div>
    </main>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      aria-label={title}
      className="mt-10 grid gap-4 border-t border-line pt-5 md:grid-cols-[1fr_3fr] md:gap-6 print:break-inside-avoid"
    >
      <h2 className="text-label font-semibold">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function EntryHeader({ title, meta }: { title: string; meta: string }): ReactNode {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h3 className="text-body font-semibold">{title}</h3>
      <p className="text-caption text-ink/75">{meta}</p>
    </div>
  );
}
