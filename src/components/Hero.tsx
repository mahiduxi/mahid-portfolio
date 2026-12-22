import Image from "next/image";
import { requireMedia } from "@/lib/media";
import { site } from "@/lib/site";

/**
 * Home hero (Figma "Hero", 190:228).
 * Tablet and desktop: name on the left; positioning line and photo on the right.
 * Mobile: stacked — name, line, photo.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="container-page grid grid-cols-1 gap-4 pt-8 sm:gap-6 sm:pt-14 md:grid-cols-[minmax(0,679fr)_minmax(0,581fr)] md:gap-0 lg:pt-20"
    >
      {/* Each line rises from its own mask on load (pure CSS: no wait for JavaScript). */}
      <h1 id="hero-heading" className="text-display font-semibold">
        <span className="line-mask block">
          <span className="load-line">Hello!</span>
        </span>{" "}
        <span className="line-mask inline-block">
          <span className="load-line [--delay:85ms]">I’m</span>
        </span>{" "}
        <span className="line-mask inline-block lg:block">
          <span className="load-line [--delay:170ms]">Mahid.</span>
        </span>
      </h1>

      <div className="flex min-w-0 flex-col gap-6 sm:gap-8 lg:-ml-1.25 lg:gap-9">
        <p className="max-w-[581px] load-rise text-heading-md text-ink [--delay:320ms]">
          {site.heroLine}
        </p>

        {/* Match the Figma crop of the 705px-wide portrait within the 581px frame. */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-canvas sm:aspect-[581/400] lg:ml-1.25">
          <div
            data-parallax="5"
            className="absolute top-[48.5%] left-[49.14%] aspect-[357/320] w-[121.34%] -translate-1/2"
          >
            <Image
              src={site.portrait.src}
              placeholder="blur"
              blurDataURL={requireMedia(site.portrait.src).blurDataURL}
              alt={site.portrait.alt}
              fill
              priority
              sizes="(min-width: 1440px) 705px, (min-width: 768px) 56vw, 121vw"
              className="load-settle object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
