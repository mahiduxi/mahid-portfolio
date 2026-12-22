"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Starts the scroll motion layer (src/lib/motion.ts) for the page it sits in. Place it at the
 * end of a page's content (not in a layout): its effect then runs only after that page has
 * hydrated, so the motion layer never touches markup React hasn't attached to yet. It animates
 * only its own page (the nearest <main>): Next keeps the previous page mounted but hidden.
 * The library chunk loads lazily, off the critical path. If it ever fails to load, the
 * html.motion gate is removed and everything simply shows.
 */
export function ScrollMotion() {
  const pathname = usePathname();
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    import("@/lib/motion")
      .then(({ bootMotion, animatePage }) => {
        if (cancelled) return;
        const page = marker.current?.closest("main");
        if (!page) return;
        bootMotion();
        cleanup = animatePage(page);
      })
      .catch(() => document.documentElement.classList.remove("motion"));

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return <span ref={marker} hidden />;
}
