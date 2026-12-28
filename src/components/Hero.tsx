import { Geist } from "next/font/google";
import Image from "next/image";
import { requireMedia } from "@/lib/media";
import { site } from "@/lib/site";

// Used by the intro only, so it's loaded here instead of on every page.
const geist = Geist({ subsets: ["latin"], display: "swap" });

/**
 * Home hero (Figma "Homepage - Updated", 677:119 and 677:120).
 * Tablet and desktop: small photo and name on the left, intro on the right.
 * Mobile: stacked.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="container-showcase grid grid-cols-1 gap-7 pt-10 sm:pt-14 md:grid-cols-[minmax(0,290fr)_minmax(0,830fr)] md:gap-0 md:pt-20 lg:pt-35"
    >
      <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-2.5 lg:pt-1.25">
        <Image
          src={site.avatar.src}
          alt={site.avatar.alt}
          width={62}
          height={62}
          priority
          placeholder="blur"
          blurDataURL={requireMedia(site.avatar.src).blurDataURL}
          quality={90}
          className="size-15.5 rounded-media bg-panel object-cover"
        />
        <h1 id="hero-heading" className="text-body leading-5">
          <span className="block text-caption leading-4.5 text-subtext">Hello</span> I’m Mahid
        </h1>
      </div>

      <p className={`${geist.className} text-intro text-pretty text-ink`}>{site.intro}</p>
    </section>
  );
}
