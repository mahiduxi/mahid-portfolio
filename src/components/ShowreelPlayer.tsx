"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";

// The Mux player (~200 KB) is only downloaded after the visitor clicks play.
const MuxPlayer = dynamic(() => import("@mux/mux-player-react"), { ssr: false });

type ShowreelPlayerProps = {
  playbackId: string;
  poster: string;
  posterAlt: string;
  blurDataURL?: string;
};

/**
 * Click-to-play showreel ("facade"): shows the poster and a play button; on click,
 * loads the Mux player, which streams at the right quality for the connection.
 */
export function ShowreelPlayer({
  playbackId,
  poster,
  posterAlt,
  blurDataURL,
}: ShowreelPlayerProps) {
  const [started, setStarted] = useState(false);

  if (started) {
    return (
      <div className="absolute inset-0 animate-fade-in">
        <MuxPlayer
          playbackId={playbackId}
          streamType="on-demand"
          autoPlay
          accentColor="#ea3804"
          metadata={{ video_title: "Mahid Mia — Showreel" }}
          className="absolute inset-0 size-full"
          style={{ aspectRatio: "3 / 2" }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setStarted(true)}
      className="group absolute inset-0 size-full cursor-pointer"
    >
      <span className="sr-only">Play showreel</span>
      <Image
        src={poster}
        alt={posterAlt}
        fill
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        sizes="(min-width: 1440px) 1260px, 100vw"
        className="object-cover transition-transform duration-400 ease-out group-hover:duration-600 motion-safe:group-hover:scale-[1.02]"
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full bg-ink/85 text-white shadow-lg ring-1 ring-white/20 backdrop-blur-nav transition-transform duration-200 ease-out motion-safe:group-hover:scale-106 motion-safe:group-active:scale-95 sm:size-20"
      >
        <svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor" className="ml-1">
          <path d="M7 4.5v17a1 1 0 0 0 1.52.85l13.6-8.5a1 1 0 0 0 0-1.7L8.52 3.65A1 1 0 0 0 7 4.5Z" />
        </svg>
      </span>
    </button>
  );
}
