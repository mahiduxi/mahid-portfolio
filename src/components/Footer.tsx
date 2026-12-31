import { ButtonPill } from "@/components/ButtonPill";
import { site } from "@/lib/site";

/**
 * Site footer (Figma "Footer", 190:149).
 * Desktop: credit on the left, social pills on the right. Mobile: stacked and centered, pills on top.
 * Same container as the top bar (NavBar), so their edges line up at every width.
 */
export function Footer() {
  const socials = [
    { label: "LinkedIn", href: site.social.linkedin },
    { label: "X", href: site.social.x },
    { label: "Dribbble", href: site.social.dribbble },
  ] as const;

  return (
    <footer className="border-t border-line print:hidden">
      <div className="container-navigation flex flex-col-reverse items-center gap-4 py-6 sm:flex-row sm:justify-between sm:py-4">
        <p className="text-ui text-subtext">Designed and built by Mahid</p>
        <ul className="flex items-center gap-2">
          {socials.map(({ label, href }) => (
            <li key={label}>
              <ButtonPill href={href} variant="outline">
                {label}
                {href.startsWith("https://") && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </ButtonPill>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
