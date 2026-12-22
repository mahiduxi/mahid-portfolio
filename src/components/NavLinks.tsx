"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import type { NavItem } from "@/lib/nav";

/** True when `pathname` is the item's page or one of its children (/work/grove → Work). */
export function isActivePath(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavLinksProps = {
  items: NavItem[];
  /** "bar" = desktop row in the nav; "sheet" = large links in the mobile menu. */
  layout: "bar" | "sheet";
  onNavigate?: () => void;
};

/** Reads the current path and highlights the active link. */
export function NavLinks(props: NavLinksProps) {
  const pathname = usePathname();
  return <NavLinkList {...props} pathname={pathname} />;
}

/** Hook-free list, also used as the Suspense fallback (no active state). */
export function NavLinkList({
  items,
  layout,
  onNavigate,
  pathname,
}: NavLinksProps & { pathname: string | null }) {
  return (
    <ul className={layout === "bar" ? "flex items-center gap-7" : "flex flex-col gap-2"}>
      {items.map(({ label, href, newTab }, index) => {
        const active = isActivePath(pathname, href);
        return (
          <li
            key={href}
            className={layout === "sheet" ? "animate-rise" : undefined}
            style={
              layout === "sheet"
                ? ({
                    "--rise": "8px",
                    animationDelay: `${60 + index * 40}ms`,
                  } as CSSProperties)
                : undefined
            }
          >
            <Link
              href={href}
              onClick={onNavigate}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noopener" : undefined}
              aria-current={active ? "page" : undefined}
              className={
                layout === "bar"
                  ? `touch-target inline-flex px-1 py-1.5 text-ui transition-colors duration-150 ease-soft ${
                      active
                        ? "text-accent"
                        : "text-ink hover:text-accent focus-visible:text-accent"
                    }`
                  : `inline-flex py-1 text-heading font-medium transition-colors duration-150 ease-soft ${
                      active
                        ? "text-accent"
                        : "text-ink hover:text-accent focus-visible:text-accent"
                    }`
              }
            >
              {label}
              {newTab && <span className="sr-only"> (opens in a new tab)</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
