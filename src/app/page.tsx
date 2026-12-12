import { ButtonPill } from "@/components/ButtonPill";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { EmailCopy } from "@/components/EmailCopy";
import { getCaseStudies } from "@/lib/case-studies";
import { site } from "@/lib/site";

/**
 * TEMPORARY component preview (Phases 1–2). Replaced by the real Home page in Phase 3.
 * Shows the shared components with placeholder content, then the design tokens.
 */
const typeScale = [
  { token: "text-display-xl", sample: site.email, weight: "font-semibold" },
  { token: "text-display", sample: "Hello! I’m Mahid.", weight: "font-semibold" },
  { token: "text-heading-lg", sample: "Let’s Chat!", weight: "font-semibold" },
  {
    token: "text-heading",
    sample: "Six analytics dashboards merged into one workspace",
    weight: "font-medium",
  },
  { token: "text-heading-md", sample: site.heroLine, weight: "font-normal" },
  { token: "text-title", sample: "Grove", weight: "font-bold" },
  { token: "text-label", sample: "Experience", weight: "font-semibold" },
  {
    token: "text-body",
    sample: "I’m a Product Designer who enjoys making complex products feel simple.",
    weight: "font-normal",
  },
  { token: "text-ui", sample: "Work · About · Resume", weight: "font-normal" },
  { token: "text-button", sample: "View Case Study", weight: "font-normal" },
  { token: "text-caption", sample: "Shipped • 2025", weight: "font-normal" },
] as const;

const colors = [
  { name: "canvas", className: "bg-canvas border border-line" },
  { name: "ink", className: "bg-ink" },
  { name: "subtext", className: "bg-subtext" },
  { name: "accent", className: "bg-accent" },
  { name: "panel", className: "bg-panel" },
  { name: "panel-light", className: "bg-panel-light" },
  { name: "line", className: "bg-line" },
  { name: "ink-soft", className: "bg-ink-soft border border-line" },
] as const;

export default function Home() {
  const studies = getCaseStudies();

  return (
    <main id="main" className="flex-1">
      <div className="container-page pt-10">
        <p className="inline-flex rounded-full bg-ink-soft px-4 py-1.5 text-caption text-ink">
          Component preview (temporary) · placeholder content
        </p>
      </div>

      <section aria-labelledby="work-heading" className="container-page pt-12">
        <h2 id="work-heading" className="text-heading font-medium">
          The work
        </h2>
        <ul className="mt-7.5 flex flex-col gap-7.5">
          {studies.map((study, index) => (
            <li key={study.slug}>
              <CaseStudyCard study={study} priority={index === 0} />
            </li>
          ))}
        </ul>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="container-page scroll-mt-20 py-section lg:py-35"
      >
        <h2 id="contact-heading" className="text-heading-lg font-semibold text-subtext">
          Let’s Chat!
        </h2>
        <div className="mt-5">
          <EmailCopy email={site.email} />
        </div>
      </section>

      <section aria-labelledby="buttons" className="container-page border-t border-line py-12">
        <h2 id="buttons" className="text-label font-semibold">
          Buttons
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ButtonPill href="/#contact" variant="accent">
            Contact
          </ButtonPill>
          <ButtonPill href="/resume" variant="dark">
            Resume
          </ButtonPill>
          <ButtonPill variant="light">View Case Study</ButtonPill>
          <ButtonPill href="https://www.linkedin.com/" variant="outline">
            LinkedIn
          </ButtonPill>
        </div>
      </section>

      <details className="container-page border-t border-line py-12">
        <summary className="cursor-pointer text-label font-semibold">Design tokens</summary>
        <ul className="mt-6 flex flex-col gap-8">
          {typeScale.map(({ token, sample, weight }) => (
            <li key={token} className="flex flex-col gap-1 border-t border-line pt-4">
              <code className="text-caption text-ink/70">{token}</code>
              <span className={`${token} ${weight} break-words`}>{sample}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {colors.map(({ name, className }) => (
            <li key={name} className="flex flex-col gap-2">
              <span className={`block h-20 rounded-card ${className}`} />
              <code className="text-caption">{name}</code>
            </li>
          ))}
        </ul>
      </details>
    </main>
  );
}
