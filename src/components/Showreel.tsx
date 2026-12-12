import Image from "next/image";

type ShowreelProps = {
  /**
   * Mux playback ID. Until the showreel is uploaded to Mux this is empty and the
   * poster shows a "coming soon" label. With an ID, a click-to-play Mux player
   * (loaded only on click) replaces the poster — added when the video is ready.
   */
  playbackId?: string;
};

/** "Here's your showreel!" (Figma 190:467): heading + 3:2 poster/video. */
export function Showreel({ playbackId }: ShowreelProps) {
  return (
    <section aria-labelledby="showreel-heading" className="container-page">
      <h2 id="showreel-heading" className="text-heading-lg leading-[1.04] font-semibold">
        Here’s your showreel!
      </h2>

      <div className="relative mt-6 aspect-[3/2] overflow-hidden rounded-card bg-canvas sm:mt-7.5">
        <Image
          src="/images/showreel-poster.jpg"
          alt="Hand holding a phone showing a chat app interface (showreel poster)"
          fill
          sizes="(min-width: 1440px) 1260px, 100vw"
          className="object-cover"
        />
        {!playbackId && (
          <p className="absolute bottom-4 left-4 rounded-full bg-glass px-4 py-2 text-button text-ink backdrop-blur-nav sm:bottom-6 sm:left-6">
            Showreel coming soon
          </p>
        )}
      </div>
    </section>
  );
}
