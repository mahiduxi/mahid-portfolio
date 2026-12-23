import type { Metadata } from "next";
import { Inter } from "next/font/google";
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
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, resumeSchema } from "@/lib/seo";
import { site } from "@/lib/site";
import styles from "./resume.module.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = pageMetadata({
  fullTitle: `${site.name} Resume — Product Designer, SaaS and Fintech`,
  description: `Resume of ${site.name}, a product designer with 4+ years in B2B SaaS and fintech: experience, skills, tools and education, with a PDF to download.`,
  path: "/resume",
});

/**
 * The approved résumé (Figma frame 572:438), with its original document layout.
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
    <main id="main" className={`${inter.className} ${styles.page}`}>
      <JsonLd data={resumeSchema()} />
      <div className={styles.actions}>
        {resumePlaceholder ? (
          <PrintButton />
        ) : (
          <a href="/Mahid-Mia-Resume.pdf" download className={buttonPillClasses()}>
            Download PDF
          </a>
        )}
      </div>

      <article className={styles.paper} aria-label="Resume">
        {resumePlaceholder && (
          <p className="mb-8 rounded-control bg-ink-soft px-4 py-3 text-button text-ink print:hidden">
            Placeholder: this resume text comes from the Figma template and still needs your real
            experience.
          </p>
        )}

        <header className={styles.heading}>
          <div className={styles.identity}>
            <h1>{site.name}</h1>
            <p>{site.jobTitle}</p>
          </div>
          <dl className={styles.contacts}>
            {contacts.map(({ label, value, href }) => (
              <div key={label}>
                <dt>{label}:</dt>
                <dd>
                  <a href={href}>{value}</a>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <p className={styles.intro}>{resumeIntro}</p>
        <hr className={styles.divider} />

        <div className={styles.sections}>
          <ResumeSection title="Experience">
            <ul className={styles.entries}>
              {resumeExperience.map((job) => (
                <li key={job.company}>
                  <EntryHeader title={job.title} subtitle={job.company} dates={job.dates} />
                  <ul className={`${styles.bullets} ${styles.highlights}`}>
                    {job.highlights.map((highlight) => (
                      <li key={highlight.slice(0, 32)}>{highlight}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection title="Skills">
            <div className={`${styles.columns} ${styles.skills}`}>
              {resumeSkills.map(({ group, items }) => (
                <div key={group}>
                  <h3 className={styles.entryTitle}>{group}</h3>
                  <ul className={styles.bullets}>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title="Tools">
            <ul className={`${styles.columns} ${styles.tools}`}>
              {resumeTools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection title="Education">
            <ul className={styles.entries}>
              {resumeEducation.map((entry) => (
                <li key={entry.qualification}>
                  <EntryHeader
                    title={entry.qualification}
                    subtitle={entry.institution}
                    dates={entry.dates}
                  />
                </li>
              ))}
            </ul>
          </ResumeSection>
        </div>
      </article>
    </main>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className={styles.section}>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function EntryHeader({
  title,
  subtitle,
  dates,
}: {
  title: string;
  subtitle: string;
  dates: string;
}) {
  return (
    <div className={styles.entryHeader}>
      <div>
        <h3 className={styles.entryTitle}>{title}</h3>
        <p className={styles.entrySubtitle}>{subtitle}</p>
      </div>
      <p className={styles.dates}>{dates}</p>
    </div>
  );
}
