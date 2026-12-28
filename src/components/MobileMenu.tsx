"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavLinks } from "@/components/NavLinks";
import { ButtonPill } from "@/components/ButtonPill";
import { contactHref, type NavItem } from "@/lib/nav";
import { site } from "@/lib/site";

/**
 * Full-screen menu for screens below 768px (PLAN.md 4.2).
 * Uses the native <dialog> element: it traps focus, closes on Escape and
 * makes the rest of the page inert. Page scroll is locked while open.
 */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  // Safari draws the focus ring on the ✕ button even when the menu was opened with a tap. The
  // ring is for keyboard users, so it's hidden after a tap until a key is pressed.
  const [tapped, setTapped] = useState(false);
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState(pathname);

  // Close when the route changes (e.g. browser back button). Adjusting state during
  // render is React's recommended pattern for this instead of an effect.
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setOpen(false);
  }

  // Sync React state → native dialog, and lock page scroll while open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Close if the screen grows past the mobile breakpoint while open.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 48rem)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!tapped) return;
    const onKeyDown = () => setTapped(false);
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [tapped]);

  const close = () => setOpen(false);
  const iconButton = `inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-ink-soft ${tapped ? "outline-none" : ""}`;

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          setTapped(event.detail > 0); // 0 when pressed with the keyboard
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={`${iconButton} md:hidden`}
      >
        <span className="sr-only">Open menu</span>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M3 8h16M3 14h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label="Menu"
        onClose={close}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-canvas p-0 text-ink opacity-100 transition-[opacity,translate,display,overlay] transition-discrete duration-250 ease-out not-open:opacity-0 not-open:duration-150 backdrop:bg-transparent md:hidden starting:open:opacity-0 motion-safe:starting:open:-translate-y-2"
      >
        <div className="container-page flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line py-4.5">
            <Link href="/" onClick={close} className="text-label font-medium tracking-[-0.03em]">
              {site.name}
            </Link>
            <button type="button" onClick={close} autoFocus className={iconButton}>
              <span className="sr-only">Close menu</span>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path
                  d="M5.5 5.5l11 11M16.5 5.5l-11 11"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Main" className="flex-1 pt-10">
            <NavLinks items={items} layout="sheet" onNavigate={close} />
          </nav>

          <div className="flex flex-col items-start gap-4 border-t border-line py-8">
            <ButtonPill
              href={contactHref}
              variant="accent"
              onClick={close}
              className="max-md:px-9.5 max-md:py-3.25 max-md:text-label"
            >
              Contact
            </ButtonPill>
            <a
              href={`mailto:${site.email}`}
              className="text-body text-ink/70 underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
