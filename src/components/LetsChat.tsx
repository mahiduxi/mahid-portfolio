import { EmailCopy } from "@/components/EmailCopy";
import { site } from "@/lib/site";

/** "Let's Chat!" contact block (Figma 190:157). Target of the nav's Contact link (/#contact). */
export function LetsChat() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="container-page scroll-mt-20 py-section lg:py-35"
    >
      <h2
        id="contact-heading"
        data-split
        className="text-heading-md font-semibold text-subtext sm:text-heading-lg"
      >
        Let’s Chat!
      </h2>
      <div data-reveal data-reveal-delay="0.15" className="mt-3 sm:mt-5">
        <EmailCopy email={site.email} />
      </div>
    </section>
  );
}
