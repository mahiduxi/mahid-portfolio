import Link from "next/link";
import type { Route } from "next";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Pill button from Figma. Four variants:
 * - accent: "Contact" in the nav (orange)
 * - dark: "Resume" on About
 * - light: "View Case Study" on cards
 * - outline: social links in the footer
 *
 * Renders a Next.js Link for internal hrefs, a plain <a> for external/mailto,
 * and a <span> when `href` is omitted (visual only, e.g. inside a card that is already a link).
 */
type Variant = "accent" | "dark" | "light" | "outline";

const base =
  "touch-target inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.97]";

const variants: Record<Variant, string> = {
  accent: "bg-accent px-7.5 py-2.5 text-ui text-white hover:bg-ink",
  dark: "bg-ink px-6.75 py-3 text-button text-white hover:bg-ink/85",
  light: "bg-white px-6.75 py-3 text-button text-ink hover:bg-ink hover:text-white",
  outline:
    "border border-subtext/20 px-4.5 py-1.25 text-ui text-subtext hover:border-ink/30 hover:text-ink",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonPillProps = CommonProps &
  (
    | ({ href: Route } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">)
    | ({ href: `mailto:${string}` | `https://${string}` } & Omit<
        ComponentPropsWithoutRef<"a">,
        "href" | "className"
      >)
    | ({ href?: undefined } & Omit<ComponentPropsWithoutRef<"span">, "className">)
  );

export function buttonPillClasses(variant: Variant = "dark", className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}

export function ButtonPill({ variant = "dark", className, children, ...props }: ButtonPillProps) {
  const classes = buttonPillClasses(variant, className);

  if (props.href === undefined) {
    const rest = { ...props } as Omit<ComponentPropsWithoutRef<"span">, "className"> & {
      href?: undefined;
    };
    delete rest.href;
    return (
      <span className={classes} {...rest}>
        {children}
      </span>
    );
  }

  if (props.href.startsWith("mailto:") || props.href.startsWith("https://")) {
    const { href, ...rest } = props as ComponentPropsWithoutRef<"a"> & { href: string };
    const external = href.startsWith("https://");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { href, ...rest } = props as ComponentPropsWithoutRef<typeof Link> & { href: Route };
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
