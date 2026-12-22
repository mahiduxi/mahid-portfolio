import { ShowreelPlayer } from "@/components/ShowreelPlayer";
import { requireMedia } from "@/lib/media";
import { site } from "@/lib/site";

const POSTER = "/images/showreel-poster.jpg";
const POSTER_ALT = "Hand holding a phone showing a chat app interface (showreel poster)";

/**
 * "Here's your showreel!" (Figma 190:467): heading + 3:2 video.
 * With site.showreelPlaybackId set: poster + play button, Mux player loads on click.
 * Without it: the centered “Dropping soon!” placeholder.
 */
export function Showreel() {
  const playbackId = site.showreelPlaybackId;

  return (
    <section aria-labelledby="showreel-heading" className="container-page">
      <h2 id="showreel-heading" data-split className="text-heading-lg leading-[1.04] font-semibold">
        Here’s your showreel!
      </h2>

      <div
        data-reveal="wipe"
        className="relative mt-6 grid aspect-[3/2] place-items-center overflow-hidden rounded-card bg-showreel-placeholder sm:mt-7.5"
      >
        {playbackId ? (
          <ShowreelPlayer
            playbackId={playbackId}
            poster={POSTER}
            posterAlt={POSTER_ALT}
            blurDataURL={requireMedia(POSTER).blurDataURL}
          />
        ) : (
          <p className="text-title font-normal tracking-[-0.05em] text-ink sm:text-[1.5625rem]/[1.3]">
            Dropping soon!
          </p>
        )}
      </div>
    </section>
  );
}
