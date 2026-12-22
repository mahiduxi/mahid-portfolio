"use client";

import { useEffect, useRef } from "react";

/**
 * The site's one scroll effect (motion.md, "Scroll motion"): films marked `data-settle` ease
 * from 104% to 100% inside their fixed frame as they scroll in. Nothing is hidden, faded or
 * moved, so there is never anything to wait for. Runs once per film; without JavaScript, or
 * with reduced motion, films simply sit at 100%.
 *
 * Place it at the end of a page's <main>, not in a layout: it then runs after that page has
 * hydrated and only touches that page (Next keeps the previous page mounted but hidden).
 */
export function SettleOnScroll() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const films = marker.current?.closest("main")?.querySelectorAll<HTMLElement>("[data-settle]");
    if (!films) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-settle", "in");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const film of films) {
      // Only films still below the screen: one already in view must not jump.
      if (film.dataset.settle === "in") continue;
      if (film.getBoundingClientRect().top <= window.innerHeight) continue;
      film.setAttribute("data-settle", "wait");
      observer.observe(film);
    }

    return () => {
      observer.disconnect();
      for (const film of films) {
        if (film.dataset.settle === "wait") film.setAttribute("data-settle", "");
      }
    };
  }, []);

  return <span ref={marker} hidden />;
}
