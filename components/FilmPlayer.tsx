"use client";

import { useEffect } from "react";
import { getAmbient } from "@/lib/ambient";

export default function FilmPlayer() {
  useEffect(() => () => getAmbient().setFilmPlaying(false), []);

  return (
    <video
      aria-label="Port Version, a Joseph The Great studio film"
      width={960}
      height={720}
      controls
      playsInline
      preload="none"
      poster="/films/port-version.webp"
      onPlay={() => getAmbient().setFilmPlaying(true)}
      onPause={() => getAmbient().setFilmPlaying(false)}
      onEnded={() => getAmbient().setFilmPlaying(false)}
      onError={() => getAmbient().setFilmPlaying(false)}
    >
      <source src="/films/port-version.mp4" type="video/mp4" />
      <a href="/films/port-version.mp4">Open Port Version</a>
    </video>
  );
}
