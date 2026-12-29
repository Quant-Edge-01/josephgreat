"use client";

import { useEffect } from "react";
import { getAmbient } from "@/lib/ambient";

type FilmPlayerProps = {
  title: string;
  src: string;
  poster: string;
  width: number;
  height: number;
};

function updateAmbient() {
  const films = document.querySelectorAll<HTMLVideoElement>("video[data-studio-film]");
  getAmbient().setFilmPlaying(Array.from(films).some(film => !film.paused && !film.ended && !film.error));
}

export default function FilmPlayer({ title, src, poster, width, height }: FilmPlayerProps) {
  useEffect(() => () => getAmbient().setFilmPlaying(false), []);

  return (
    <video
      data-studio-film
      aria-label={`${title}, a Joseph The Great studio film`}
      width={width}
      height={height}
      controls
      playsInline
      preload="none"
      poster={poster}
      onPlay={event => {
        const current = event.currentTarget;
        document.querySelectorAll<HTMLVideoElement>("video[data-studio-film]").forEach(film => {
          if (film !== current && !film.paused) film.pause();
        });
        updateAmbient();
      }}
      onPause={updateAmbient}
      onEnded={updateAmbient}
      onError={updateAmbient}
    >
      <source src={src} type="video/mp4" />
      <a href={src}>Open {title}</a>
    </video>
  );
}
