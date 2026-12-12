import Image from "next/image";
import { ShowreelPlayer } from "@/components/ShowreelPlayer";
import { requireMedia } from "@/lib/media";
import { site } from "@/lib/site";

const POSTER = "/images/showreel-poster.jpg";
const POSTER_ALT = "Hand holding a phone showing a chat app interface (showreel poster)";

/**
 * "Here's your showreel!" (Figma 190:467): heading + 3:2 video.
 * With site.showreelPlaybackId set: poster + play button, Mux player loads on click.
 * Without it: poster with a "Showreel coming soon" label.
 */
export function Showreel() {
  const { blurDataURL } = requireMedia(POSTER);
  const playbackId = site.showreelPlaybackId;

  return (
    <section aria-labelledby="showreel-heading" className="container-page">
      <h2 id="showreel-heading" className="reveal text-heading-lg leading-[1.04] font-semibold">
        Here’s your showreel!
      </h2>

      <div className="relative mt-6 aspect-[3/2] reveal-lg overflow-hidden rounded-card bg-canvas sm:mt-7.5">
        {playbackId ? (
          <ShowreelPlayer
            playbackId={playbackId}
            poster={POSTER}
            posterAlt={POSTER_ALT}
            blurDataURL={blurDataURL}
          />
        ) : (
          <>
            <Image
              src={POSTER}
              alt={POSTER_ALT}
              fill
              placeholder="blur"
              blurDataURL={blurDataURL}
              sizes="(min-width: 1440px) 1260px, 100vw"
              className="object-cover"
            />
            <p className="absolute bottom-4 left-4 rounded-full bg-glass px-4 py-2 text-button text-ink backdrop-blur-nav sm:bottom-6 sm:left-6">
              Showreel coming soon
            </p>
          </>
        )}
      </div>
    </section>
  );
}
