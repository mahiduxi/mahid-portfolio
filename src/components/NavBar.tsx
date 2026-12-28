import Link from "next/link";
import { Suspense } from "react";
import { ButtonPill } from "@/components/ButtonPill";
import { MobileMenu } from "@/components/MobileMenu";
import { NavLinkList, NavLinks } from "@/components/NavLinks";
import { isResumeAvailable } from "@/content/resume";
import { contactHref, navItems } from "@/lib/nav";
import { site } from "@/lib/site";

/**
 * Sticky top bar (Figma "Nav Bar", 190:233).
 * Desktop (≥768px): logo · centered links · Contact pill.
 * Mobile: logo · Contact pill + menu button (opens MobileMenu).
 */
export function NavBar() {
  const items = isResumeAvailable ? navItems : navItems.filter(({ href }) => href !== "/resume");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-glass backdrop-blur-nav print:hidden">
      <div className="container-navigation grid grid-cols-[1fr_auto] items-center gap-4 py-4.5 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="touch-target justify-self-start py-2.5 pr-1 text-label leading-3.5 font-medium tracking-[-0.03em]"
        >
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          {/* Fallback keeps the links visible (without the active state) if the pathname
              isn't known at prerender time. */}
          <Suspense fallback={<NavLinkList items={items} layout="bar" pathname={null} />}>
            <NavLinks items={items} layout="bar" />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <ButtonPill
            href={contactHref}
            variant="accent"
            className="max-md:px-6 max-md:py-1.75 max-md:text-caption"
          >
            Contact
          </ButtonPill>
          <Suspense fallback={null}>
            <MobileMenu items={items} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
