import { EmailCopy } from "@/components/EmailCopy";
import { site } from "@/lib/site";

/** "Let's Chat!" contact block (Figma 677:109). Target of the nav's Contact link (/#contact). */
export function LetsChat() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="container-showcase scroll-mt-20 py-section max-md:py-[calc(var(--section-gap)+1.875rem)] lg:py-35"
    >
      <h2 id="contact-heading" className="text-heading-md leading-[1.2] font-medium text-subtext">
        Let’s Chat!
      </h2>
      <div className="mt-3 sm:mt-1 lg:mt-0">
        <EmailCopy email={site.email} />
      </div>
    </section>
  );
}
