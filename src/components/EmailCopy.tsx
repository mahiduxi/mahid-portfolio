"use client";

import { useEffect, useRef, useState } from "react";

type EmailCopyProps = {
  email: string;
};

/**
 * Large email address with a copy button (Figma "Email and Copy Icon", 190:160).
 * Tapping the address opens the mail app; the button copies it to the clipboard
 * and shows "Copied!" (announced to screen readers).
 * ≥640px: icon button beside the address. Below 640px: labeled pill under it,
 * because the address already fills the screen width.
 */
export function EmailCopy({ email }: EmailCopyProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Fallback for browsers that block the async Clipboard API (older Safari, embedded webviews).
      setStatus(legacyCopy(email) ? "copied" : "failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  }

  const message = status === "copied" ? "Copied!" : status === "failed" ? "Couldn’t copy" : "";

  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
      <a
        href={`mailto:${email}`}
        className="max-w-full text-display-xl font-semibold wrap-anywhere text-ink transition-colors duration-150 ease-soft hover:text-accent focus-visible:text-accent max-sm:[font-size:clamp(1.9375rem,9vw,3.3125rem)] sm:whitespace-nowrap"
      >
        {email}
      </a>

      <div className="relative">
        <button
          type="button"
          onClick={copy}
          className="touch-target inline-flex min-h-11 items-center gap-2 rounded-full bg-ink-soft px-4 py-2.5 text-button text-ink pressable hover:bg-ink/10 motion-safe:active:scale-[0.97] sm:size-11 sm:justify-center sm:rounded-control sm:p-0 lg:size-15"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG from Figma */}
          <img
            src="/icons/copy.svg"
            alt=""
            width={30}
            height={30}
            className="size-5 sm:size-6 lg:size-7.5"
          />
          <span className="sm:sr-only">Copy email</span>
        </button>

        <span
          role="status"
          aria-live="polite"
          className={`pointer-events-none absolute top-1/2 left-full ml-3 -translate-y-1/2 rounded-full bg-ink px-3 py-1 text-caption whitespace-nowrap text-white transition-[opacity,translate] ease-out sm:top-auto sm:bottom-full sm:left-1/2 sm:mb-2 sm:ml-0 sm:-translate-x-1/2 sm:translate-y-0 ${
            message
              ? "opacity-100 duration-200"
              : "opacity-0 duration-150 motion-safe:sm:translate-y-1"
          }`}
        >
          {message}
        </span>
      </div>
    </div>
  );
}

function legacyCopy(text: string): boolean {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  field.remove();
  return ok;
}
