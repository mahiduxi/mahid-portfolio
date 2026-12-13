import Image from "next/image";
import { requireMedia } from "@/lib/media";
import { site } from "@/lib/site";

/**
 * Home hero (Figma "Hero", 190:228).
 * Desktop (≥1024px): name on the left; positioning line and photo on the right (581px column).
 * Mobile: stacked — name, line, photo.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="container-page grid gap-6 pt-10 sm:pt-14 lg:grid-cols-[679fr_581fr] lg:gap-0 lg:pt-20"
    >
      <h1 id="hero-heading" className="text-display font-semibold">
        <span className="block">Hello!</span> I’m <span className="lg:block">Mahid.</span>
      </h1>

      <div className="flex flex-col gap-8 lg:-ml-1.25 lg:gap-9">
        <p className="max-w-[581px] text-heading-md text-ink">{site.heroLine}</p>

        {/* Match the Figma crop of the 705px-wide portrait within the 581px frame. */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-canvas lg:ml-1.25 lg:aspect-[581/400]">
          <div className="absolute top-[48.5%] left-[49.14%] aspect-[357/320] w-[121.34%] -translate-1/2">
            <Image
              src={site.portrait.src}
              placeholder="blur"
              blurDataURL={requireMedia(site.portrait.src).blurDataURL}
              alt={site.portrait.alt}
              fill
              priority
              sizes="(min-width: 1440px) 705px, (min-width: 1024px) 56vw, 121vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
