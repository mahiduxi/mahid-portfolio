import type { Route } from "next";

/** Main navigation, in Figma order. */
export const navItems: { label: string; href: Route }[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
];

/** "Contact" scrolls to the Let's Chat section on Home. */
export const contactHref = "/#contact" as Route;
