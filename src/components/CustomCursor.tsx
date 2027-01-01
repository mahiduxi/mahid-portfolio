"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { comingSoon } from "@/content/coming-soon";

type CursorState = "off" | "dot" | "small" | "view" | "soon";

/** Mouse and trackpad only. Windows high-contrast themes keep the system cursor. */
const SUPPORTED = "(hover: hover) and (pointer: fine) and (not (forced-colors: active))";
const INTERACTIVE = "a, button, summary, label, input, select, textarea, [role='button']";

function stateFor(element: Element | null): CursorState {
  if (element?.closest("[data-cursor='view']")) return "view";
  if (element?.closest("[data-cursor='soon']")) return "soon";
  return element?.closest(INTERACTIVE) ? "small" : "dot";
}

/**
 * The site's mouse cursor (motion.md, "Custom cursor"): an 18px accent circle that shrinks to 12px over
 * links and buttons, and becomes an accent label over case study cards: "View" on data-cursor="view",
 * "Coming Soon" on data-cursor="soon".
 *
 * It sits exactly on the pointer, with no trailing, and never re-renders: position and state are
 * written straight to the element. The system cursor is only hidden (globals.css) once the mouse
 * has moved and this one is showing, so there is always a cursor on screen.
 */
export function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const refresh = useRef<() => void>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    const element = cursor.current;
    if (!element) return;

    const root = document.documentElement;
    const supported = window.matchMedia(SUPPORTED);
    let x = 0;
    let y = 0;
    let shown = false;

    const point = (target: Element | null) => {
      element.dataset.state = stateFor(target);
      // White on the orange and black buttons, so the orange circle never disappears.
      element.toggleAttribute("data-light", !!target?.closest(".bg-accent, .bg-ink"));
    };
    const hide = () => {
      shown = false;
      element.dataset.state = "off";
      root.removeAttribute("data-custom-cursor");
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !supported.matches) {
        if (shown) hide();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (shown) return;
      shown = true;
      root.setAttribute("data-custom-cursor", "");
      point(event.target as Element);
    };
    const over = (event: PointerEvent) => {
      if (shown) point(event.target as Element);
    };
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };
    // The page can also move under a still mouse: after scrolling or opening another page.
    const settle = () => {
      if (shown) point(document.elementFromPoint(x, y));
    };
    refresh.current = settle;

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointercancel", hide);
    window.addEventListener("blur", hide);
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    document.addEventListener("scrollend", settle, { passive: true });
    supported.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("scrollend", settle);
      supported.removeEventListener("change", hide);
    };
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => refresh.current?.());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <div
      ref={cursor}
      data-state="off"
      aria-hidden="true"
      className="group/cursor pointer-events-none fixed top-0 left-0 z-50 size-0 will-change-transform select-none data-[state=off]:invisible print:hidden"
    >
      <span className="absolute -top-2.25 -left-2.25 size-4.5 rounded-full bg-accent transition-[scale,opacity,background-color] duration-100 ease-out group-data-light/cursor:bg-white group-data-[state=small]/cursor:scale-[0.67] group-data-[state=soon]/cursor:opacity-0 group-data-[state=view]/cursor:opacity-0" />
      <Label
        text="View"
        className="pr-4 pl-3.5 group-data-[state=view]/cursor:scale-100 group-data-[state=view]/cursor:opacity-100 group-data-[state=view]/cursor:duration-200"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        >
          <path d="M1.5 9S4.1 3.9 9 3.9 16.5 9 16.5 9 13.9 14.1 9 14.1 1.5 9 1.5 9Z" />
          <circle cx="9" cy="9" r="2.3" />
        </svg>
      </Label>
      <Label
        text={comingSoon.status}
        className="px-4 group-data-[state=soon]/cursor:scale-100 group-data-[state=soon]/cursor:opacity-100 group-data-[state=soon]/cursor:duration-200"
      />
    </div>
  );
}

type LabelProps = {
  text: string;
  /** Side padding and the cursor state that shows this label. */
  className: string;
  /** Optional 18px line icon. */
  children?: ReactNode;
};

/**
 * Accent pill, centered on the pointer. Its background is the accent over a light base instead of
 * over the card, so every label is exactly the same color on light and dark covers.
 */
function Label({ text, className, children }: LabelProps) {
  return (
    <span
      className={`absolute top-0 left-0 flex -translate-1/2 scale-75 items-center gap-1.5 rounded-full bg-panel bg-[linear-gradient(var(--color-glass-accent),var(--color-glass-accent))] py-2 text-ui whitespace-nowrap text-white opacity-0 transition-[scale,opacity] duration-100 ease-out ${className}`}
    >
      {children}
      {text}
    </span>
  );
}
