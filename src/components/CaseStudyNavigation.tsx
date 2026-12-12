"use client";

import { useEffect, useState } from "react";

type SectionLink = { anchor: string; label: string };

export function CaseStudyNavigation({ links, size }: { links: SectionLink[]; size?: "regular" }) {
  const [active, setActive] = useState<string | undefined>(links[0]?.anchor);

  useEffect(() => {
    let frame = 0;
    const headings = links.flatMap(({ anchor }) => {
      const element = document.getElementById(anchor);
      return element ? [{ anchor, element }] : [];
    });

    const update = () => {
      const visible = headings.findLast(
        ({ element }) => element.getBoundingClientRect().top <= 176,
      );
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive((atBottom ? headings.at(-1) : (visible ?? headings[0]))?.anchor);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [links]);

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-20 z-20 min-w-0 self-start border-b border-line bg-canvas xl:pointer-events-none xl:top-32 xl:col-start-1 xl:row-start-1 xl:border-0 xl:bg-transparent"
    >
      <ul
        className={`container-navigation flex gap-3 overflow-x-auto xl:flex-col xl:items-start xl:overflow-visible ${size === "regular" ? "xl:gap-2.5" : "xl:gap-2"}`}
      >
        {links.map(({ anchor, label }) => (
          <li key={anchor} className="shrink-0 xl:pointer-events-auto">
            <a
              href={`#${anchor}`}
              aria-current={active === anchor ? "location" : undefined}
              className={`flex min-h-11 items-center leading-6 font-normal tracking-[-0.145px] whitespace-nowrap text-subtext hover:text-ink aria-[current=location]:text-ink xl:min-h-0 xl:pointer-coarse:min-h-11 ${size === "regular" ? "text-body" : "text-ui"}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
