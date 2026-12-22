/**
 * Scroll motion engine (GSAP-MOTION.md). Loaded lazily by <ScrollMotion> after the page is
 * interactive, so it never delays the first paint.
 *
 * Pages opt in with data attributes (server components stay server components):
 *   data-reveal            group rises into place once as it scrolls in
 *   data-reveal="stagger"  direct children rise one after another
 *   data-reveal="media"    image/video rises; [data-reveal-inner] settles inside the frame
 *   data-reveal="pop"      rises with a slight scale (end-of-page call to action)
 *   data-reveal="wipe"     frame opens bottom to top (clip-path)
 *   data-reveal-delay="s"  extra delay in seconds (pairs side-by-side groups)
 *   data-card              signature case study card: wipe + film settle + text stagger
 *   data-split             heading lines rise from a mask (SplitText)
 *   data-count             number counts up once (the original text is restored exactly)
 *   data-parallax="n"      drifts n% while scrolling (desktop, fine pointer only)
 *
 * Rules: everything plays once and forward only; anything already on screen when the page
 * starts is left alone (it has its CSS load animation instead), so nothing flashes or hides.
 * Reduced motion: no movement; split headings just fade in.
 */
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

const REDUCED = "(prefers-reduced-motion: reduce)";
const FULL = "(prefers-reduced-motion: no-preference)";
/** Two-column card layout and up. */
const WIDE = "(min-width: 768px)";
/** Mouse or trackpad on a large screen: smooth scroll and parallax. */
const DESKTOP = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

/** Same curves as the CSS tokens (--ease-out, --ease-out-expo). */
const ease = {
  out: "power3.out" as gsap.EaseString | gsap.EaseFunction,
  expo: "power4.out" as gsap.EaseString | gsap.EaseFunction,
};

let booted = false;
let lenis: Lenis | null = null;

/** Run once: plugins, eases, Lenis smooth scroll, refresh guards. */
export function bootMotion() {
  if (booted) return;
  booted = true;

  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  ease.out = CustomEase.create("siteOut", "0.23, 1, 0.32, 1");
  ease.expo = CustomEase.create("siteExpo", "0.16, 1, 0.3, 1");

  ScrollTrigger.config({ ignoreMobileResize: true });
  // Refresh triggers in page order, not creation order.
  ScrollTrigger.addEventListener("refreshInit", () => ScrollTrigger.sort());

  if (matchMedia(FULL).matches && matchMedia(DESKTOP).matches) {
    lenis = new Lenis({
      lerp: 0.09, // follows the wheel and settles; a fixed duration would glide on after you stop
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false, // driven by the GSAP ticker below: exactly one driver
      anchors: true, // in-page links, honoring each section's scroll-margin
      stopInertiaOnNavigate: true, // a link click never fights the next page's scroll position
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Trigger positions go stale when the page height changes without a resize.
  let lastHeight = document.documentElement.scrollHeight;
  let timer = 0;
  new ResizeObserver(() => {
    const height = document.documentElement.scrollHeight;
    if (Math.abs(height - lastHeight) < 2) return;
    lastHeight = height;
    clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
  }).observe(document.body);
  window.addEventListener("load", () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  document.documentElement.classList.add("motion-ready");
}

/** Elements of this page only (Next keeps the previous page mounted, hidden, for instant back). */
const all = (root: ParentNode, selector: string) => [
  ...root.querySelectorAll<HTMLElement>(selector),
];
/** Fully below the screen right now: safe to set a hidden starting state. */
const belowFold = (element: Element) => element.getBoundingClientRect().top > window.innerHeight;
const delayOf = (element: HTMLElement) => Number(element.dataset.revealDelay ?? 0);
const once = (trigger: Element, start = "top 86%") => ({ trigger, start, once: true });

/** Animate one page (its root element). Returns a cleanup for when the page leaves or hides. */
export function animatePage(root: ParentNode): () => void {
  const reduced = matchMedia(REDUCED).matches;
  const splits: SplitText[] = [];

  const context = gsap.context(() => {
    splitHeadings(root, reduced, splits);
    if (reduced) return;

    reveals(root);
    counters(root);

    const media = gsap.matchMedia();
    media.add({ wide: WIDE, desktop: DESKTOP }, (self) => {
      const { wide, desktop } = self.conditions as { wide: boolean; desktop: boolean };
      cards(root, wide);
      if (desktop) parallax(root);
    });
  });

  lenis?.resize();
  return () => {
    context.revert();
    splits.forEach((split) => split.revert());
  };
}

function splitHeadings(page: ParentNode, reduced: boolean, splits: SplitText[]) {
  // If the watchdog already showed the headings (slow network), don't hide them again;
  // later pages are gated as usual.
  const html = document.documentElement;
  const gated = html.classList.contains("motion");
  html.classList.add("motion");
  for (const heading of all(page, "[data-split]")) {
    // Already played on an earlier visit (back button), or shown by the watchdog: leave it.
    if (heading.hasAttribute("data-split-ready")) continue;
    if (!gated && !belowFold(heading)) {
      heading.setAttribute("data-split-ready", "");
      continue;
    }
    if (reduced) {
      heading.setAttribute("data-split-ready", "");
      gsap.fromTo(heading, { opacity: 0 }, { opacity: 1, duration: 0.3, clearProps: "opacity" });
      continue;
    }
    const onScreen = !belowFold(heading);
    let played = false;
    const split = SplitText.create(heading, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        heading.setAttribute("data-split-ready", "");
        if (played) return;
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 0.95,
          stagger: 0.085,
          ease: ease.expo,
          delay: onScreen ? 0.05 : 0,
          scrollTrigger: onScreen ? undefined : once(heading, "top 88%"),
          onStart: () => {
            played = true;
          },
        });
      },
    });
    splits.push(split);
  }
}

function reveals(page: ParentNode) {
  for (const element of all(page, "[data-reveal]")) {
    if (!belowFold(element)) continue;
    const kind = element.dataset.reveal;
    const delay = delayOf(element);

    if (kind === "stagger") {
      gsap.fromTo(
        element.children,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: ease.out,
          stagger: 0.08,
          delay,
          clearProps: "transform,opacity",
          scrollTrigger: once(element),
        },
      );
    } else if (kind === "wipe") {
      gsap.fromTo(
        element,
        { clipPath: "inset(100% 0% 0% 0% round 16px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          duration: 1.1,
          ease: ease.expo,
          delay,
          clearProps: "clipPath",
          scrollTrigger: once(element, "top 82%"),
        },
      );
    } else if (kind === "media") {
      const timeline = gsap.timeline({ delay, scrollTrigger: once(element, "top 90%") });
      timeline.fromTo(
        element,
        { opacity: 0, y: 32, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: ease.out,
          clearProps: "transform,opacity",
        },
      );
      const inner = element.querySelector<HTMLElement>("[data-reveal-inner]");
      if (inner) {
        timeline.fromTo(
          inner,
          { scale: 1.06 },
          { scale: 1, duration: 1.4, ease: ease.out, clearProps: "transform" },
          0,
        );
      }
    } else {
      const pop = kind === "pop";
      gsap.fromTo(
        element,
        { opacity: 0, y: pop ? 24 : 28, scale: pop ? 0.96 : 1 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: pop ? 0.9 : 0.8,
          ease: ease.out,
          delay,
          clearProps: "transform,opacity",
          scrollTrigger: once(element),
        },
      );
    }
  }
}

/** Signature moment: the case study cards on Home and Work. */
function cards(page: ParentNode, wide: boolean) {
  for (const card of all(page, "[data-card]")) {
    const item = card.parentElement ?? card;
    if (!belowFold(item)) continue;

    if (!wide) {
      // Phones: a simple rise. The list item moves, not the link (the link has a press transition).
      gsap.fromTo(
        item,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: ease.out,
          clearProps: "transform,opacity",
          scrollTrigger: once(item),
        },
      );
      continue;
    }

    const film = card.querySelector<HTMLElement>("[data-card-film]");
    const text = card.querySelector<HTMLElement>("[data-card-text]");
    const timeline = gsap.timeline({ scrollTrigger: once(item, "top 80%") });
    timeline.fromTo(
      card,
      { clipPath: "inset(100% 0% 0% 0% round 16px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 16px)",
        duration: 1,
        ease: ease.expo,
        clearProps: "clipPath",
      },
    );
    if (film) {
      // The film's hover zoom is a CSS transition; pause it so it doesn't smooth these frames.
      timeline.fromTo(
        film,
        { scale: 1.12, transition: "none" },
        { scale: 1, duration: 1.4, ease: ease.out, clearProps: "transform,transition" },
        0,
      );
    }
    if (text) {
      timeline.fromTo(
        text.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: ease.out,
          stagger: 0.08,
          clearProps: "transform,opacity",
        },
        0.3,
      );
    }
  }
}

/** Numbers count up once; the exact original text comes back at the end. */
function counters(page: ParentNode) {
  for (const element of all(page, "[data-count]")) {
    if (!belowFold(element)) continue;
    const original = element.textContent ?? "";
    const match = original.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
    if (!match) continue;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replaceAll(",", ""));
    const grouped = digits.includes(",");
    const write = (value: number) => {
      const rounded = Math.round(value);
      element.textContent = `${prefix}${grouped ? rounded.toLocaleString("en-US") : rounded}${suffix}`;
    };
    const counter = { value: 0 };
    write(0);
    gsap.to(counter, {
      value: target,
      duration: 1.4,
      ease: ease.out,
      onUpdate: () => write(counter.value),
      onComplete: () => {
        element.textContent = original;
      },
      onKill: () => {
        element.textContent = original;
      },
      scrollTrigger: once(element),
    });
  }
}

/**
 * Slow drift on large photos, starting from the page's top so nothing jumps on load.
 * Moves in pixels (y), never yPercent: the photo may already be centered with a percentage
 * translate (Tailwind -translate-1/2), which GSAP reads as yPercent; overriding it would
 * knock the photo off center.
 */
function parallax(page: ParentNode) {
  for (const element of all(page, "[data-parallax]")) {
    const amount = Number(element.dataset.parallax || 6) / 100;
    gsap.fromTo(
      element,
      { y: 0 },
      {
        y: () => element.offsetHeight * amount,
        ease: "none",
        scrollTrigger: {
          trigger: element.parentElement ?? element,
          start: 0,
          end: "bottom top",
          scrub: lenis ? 0.3 : 0.8,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}
