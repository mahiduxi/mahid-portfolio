import { site } from "@/lib/site";

/**
 * TEMPORARY token preview (Phase 1). Replaced by the real Home page in Phase 3.
 * Lets you review fonts, colors and the fluid type scale on any screen size.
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
  return (
    <main id="main" className="container-page flex-1 py-section">
      <p className="text-ui text-ink/70">Phase 1 · design token preview (temporary)</p>
      <h1 className="mt-2 text-heading-md font-medium">{site.name}</h1>

      <section aria-labelledby="type" className="mt-16">
        <h2 id="type" className="text-label font-semibold">
          Type scale (Hanken Grotesk)
        </h2>
        <ul className="mt-6 flex flex-col gap-8">
          {typeScale.map(({ token, sample, weight }) => (
            <li key={token} className="flex flex-col gap-1 border-t border-line pt-4">
              <code className="text-caption text-ink/70">{token}</code>
              <span className={`${token} ${weight} break-words`}>{sample}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="color" className="mt-16">
        <h2 id="color" className="text-label font-semibold">
          Colors
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-8">
          {colors.map(({ name, className }) => (
            <li key={name} className="flex flex-col gap-2">
              <span className={`block h-20 rounded-card ${className}`} />
              <code className="text-caption">{name}</code>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="buttons" className="mt-16">
        <h2 id="buttons" className="text-label font-semibold">
          Buttons
        </h2>
        <div className="mt-6 flex flex-wrap gap-4">
          <span className="rounded-full bg-accent px-7.5 py-2.5 text-ui text-white">Contact</span>
          <span className="rounded-full bg-ink px-7 py-3 text-button text-white">Resume</span>
          <span className="rounded-full border border-line bg-white px-7 py-3 text-button">
            View Case Study
          </span>
        </div>
      </section>
    </main>
  );
}
