import { useEffect, useState } from "react";
import type { Song } from "@/data/songs";

export function CoverArt({
  song,
  size = 40,
  spinning = false,
  round = false,
}: {
  song: Song;
  size?: number;
  spinning?: boolean;
  round?: boolean;
}) {
  const [imageError, setImageError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setImageError(false);
    setLoaded(false);
  }, [song.cover]);

  return (
    <div
      aria-hidden
      className={`shrink-0 overflow-hidden border border-white/10 shadow-soft relative ${
        round ? "rounded-full" : "rounded-lg"
      } ${spinning ? "animate-spin-slow" : ""}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 25%, hsl(${song.hue} 55% 62% / 0.85), hsl(${song.hue} 45% 22% / 0.95))`,
      }}
    >
      {song.cover && !imageError ? (
        <img
          key={song.cover}
          src={song.cover}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center animate-fade-in">
          <span
            className="font-display text-ivory/85"
            style={{ fontSize: Math.max(11, size * 0.36) }}
          >
            {song.title.charAt(0)}
          </span>
        </div>
      )}
    </div>
  );
}