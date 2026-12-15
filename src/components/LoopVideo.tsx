"use client";

import { useEffect, useRef, useState } from "react";

type LoopVideoProps = {
  mp4: string;
  webm?: string;
  /** CSS object-position, same as the poster image underneath. */
  focus?: string;
  fit?: "cover" | "contain";
  className?: string;
};

/**
 * Muted, looping cover video (PLAN.md section 6). Sits on top of the poster image,
 * which stays the real content for SEO and the fallback.
 * - Defers loading with preload="none" until playback starts.
 * - Loops in view and rewinds when scrolled off screen.
 * - Never plays with "reduce motion" or Data Saver on: the poster stays.
 * - Keeps the opening frame visible until the video starts playing.
 */
export function LoopVideo({ mp4, webm, focus, fit = "cover", className = "" }: LoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);

  // Decide whether motion is allowed (and react if the user changes the setting).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const update = () => setAllowed(!reduce.matches && !connection?.saveData);
    update();
    reduce.addEventListener("change", update);
    return () => reduce.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!allowed || !video) return;

    let inView = false;
    // A small positive threshold excludes the instant that the edges only touch.
    const visibleThreshold = 0.001;

    const updatePlayback = () => {
      if (inView && !document.hidden) {
        if (!video.seeking && video.paused) {
          void video.play().catch(() => {
            /* Autoplay refused (e.g. iOS Low Power Mode): keep showing the poster. */
          });
        }
        return;
      }

      video.removeAttribute("data-playing");
      video.pause();
      if (!inView && video.currentTime > 0) video.currentTime = 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        inView = (entry?.intersectionRatio ?? 0) >= visibleThreshold;
        updatePlayback();
      },
      { threshold: visibleThreshold },
    );
    observer.observe(video);
    // A fast scroll back can make the clip visible before it has finished rewinding.
    video.addEventListener("seeked", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      observer.disconnect();
      video.removeEventListener("seeked", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      video.pause();
    };
  }, [allowed]);

  if (!allowed) return null;

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={({ currentTarget }) => {
        if (!currentTarget.paused && !currentTarget.seeking) {
          currentTarget.setAttribute("data-playing", "");
        }
      }}
      onPause={({ currentTarget }) => currentTarget.removeAttribute("data-playing")}
      className={`absolute inset-0 size-full ${fit === "contain" ? "object-contain" : "object-cover"} opacity-0 data-playing:opacity-100 ${className}`}
      style={{ objectPosition: focus ?? "50% 50%" }}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
