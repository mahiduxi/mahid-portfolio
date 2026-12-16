import type { Route } from "next";

export type NavItem = { label: string; href: Route; newTab?: boolean };

/** Main navigation, in Figma order. */
export const navItems: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume", newTab: true },
];

/** "Contact" scrolls to the Let's Chat section on Home. */
export const contactHref = "/#contact" as Route;
