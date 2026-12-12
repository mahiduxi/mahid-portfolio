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
      <h1 id="hero-heading" className="animate-rise text-display font-semibold">
        <span className="block">Hello!</span> I’m <span className="lg:block">Mahid.</span>
      </h1>

      <div className="flex flex-col gap-8 lg:-ml-1.25 lg:gap-9">
        <p className="max-w-[581px] animate-rise text-heading-md text-ink [animation-delay:80ms]">
          {site.heroLine}
        </p>

        {/* Photo crop matches Figma: image 122% of the frame width, anchored right. */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-canvas lg:ml-1.25 lg:aspect-[581/400]">
          <div className="absolute top-1/2 right-0 aspect-[3/4] w-[122.2%] -translate-y-[calc(50%+11.5px)] motion-safe:animate-settle">
            <Image
              src="/images/mahid-portrait.jpg"
              placeholder="blur"
              blurDataURL={requireMedia("/images/mahid-portrait.jpg").blurDataURL}
              alt="Mahid Mia smiling and giving a thumbs up beside a movie poster"
              fill
              priority
              sizes="(min-width: 1440px) 710px, (min-width: 1024px) 50vw, 122vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
