"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const MotionContext = createContext<{ paused: boolean; toggle?: () => void }>({ paused: false });

export function MotionControls({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <MotionContext.Provider value={{ paused, toggle: () => setPaused((value) => !value) }}>
      {children}
    </MotionContext.Provider>
  );
}

export function MotionToggle() {
  const { paused, toggle } = useContext(MotionContext);
  return (
    <button
      type="button"
      onClick={toggle}
      className="absolute right-2 bottom-2 min-h-11 rounded-full bg-ink px-4 text-ui text-white hover:bg-black motion-reduce:hidden sm:right-4 sm:bottom-4"
    >
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}

type LoopVideoProps = {
  mp4: string;
  webm?: string;
  /** CSS object-position, same as the poster image underneath. */
  focus?: string;
  className?: string;
};

/**
 * Muted, looping cover video (PLAN.md section 6). Sits on top of the poster image,
 * which stays the real content for SEO and the fallback.
 * - Downloads nothing until the card scrolls near the screen (preload="none").
 * - Plays only while visible; pauses when it scrolls away.
 * - Never plays with "reduce motion" or Data Saver on: the poster stays.
 * - Fades in only once frames are actually playing, so there's no flash.
 */
export function LoopVideo({ mp4, webm, focus, className = "" }: LoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowedByDevice, setAllowedByDevice] = useState(false);
  const { paused } = useContext(MotionContext);
  const allowed = allowedByDevice && !paused;

  // Decide whether motion is allowed (and react if the user changes the setting).
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const update = () => setAllowedByDevice(!reduce.matches && !connection?.saveData);
    update();
    reduce.addEventListener("change", update);
    return () => reduce.removeEventListener("change", update);
  }, []);

  // Play while on screen, pause when off screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!allowed || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* Autoplay refused (e.g. iOS Low Power Mode): keep showing the poster. */
          });
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.15 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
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
      onPlaying={({ currentTarget }) => currentTarget.setAttribute("data-playing", "")}
      onPause={({ currentTarget }) => currentTarget.removeAttribute("data-playing")}
      className={`absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-400 data-playing:opacity-100 ${className}`}
      style={{ objectPosition: focus ?? "50% 50%" }}
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
