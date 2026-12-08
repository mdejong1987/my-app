"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/app/components/Icon";

const VIDEO_SRC = "/videos/video-banner.mp4";

// Wel of niet afspelen? Niet bij "minder beweging" of als de bezoeker
// een databesparende modus aan heeft (Save-Data, vaak op mobiel).
function shouldAutoplay() {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const saveData = navigator.connection?.saveData === true;
  return !reduceMotion && !saveData;
}

export default function HeroVideo() {
  const videoRef = useRef(null);
  // null = nog niet bepaald (server/eerste render): geen knop tonen.
  const [isPlaying, setIsPlaying] = useState(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldAutoplay()) return;

    // De video pas laden als de rest van de pagina binnen is, zodat hij
    // de tekst, afbeeldingen en scripts niet vertraagt.
    const start = () => {
      video.src = VIDEO_SRC;
      video.play().catch(() => {
        // Autoplay geblokkeerd (bv. energiebesparing): dan maar stilstaand.
      });
    };

    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.src) video.src = VIDEO_SRC;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      {/* Bewegend beeld moet te pauzeren zijn (toegankelijkheid, WCAG 2.2.2). */}
      {isPlaying !== null && (
        <button
          type="button"
          className="absolute right-5 bottom-5 z-3 inline-flex size-11 items-center justify-center rounded-full border-2 border-white/70 bg-black/35 text-xl text-white transition-colors duration-200 hover:bg-black/60 focus-visible:bg-black/60"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Video pauzeren" : "Video afspelen"}
        >
          <Icon name={isPlaying ? "pause-fill" : "play-fill"} />
        </button>
      )}
    </>
  );
}
