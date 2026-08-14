import { CoverArt } from "./CoverArt";
import type { Song } from "@/data/songs";

export function PlaylistItem({
  song,
  active,
  playing,
  onSelect,
}: {
  song: Song;
  active: boolean;
  playing: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active}
      aria-label={`Play ${song.title} by ${song.artist}`}
      className={`group flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-all duration-300 focus-visible:ring-1 focus-visible:ring-gold/60 focus-visible:outline-none ${
        active ? "bg-white/10" : "hover:bg-white/[0.06]"
      }`}
    >
      <CoverArt song={song} size={36} />
      <span className="min-w-0 flex-1">
        <span
          className={`block truncate text-[0.82rem] ${active ? "text-ivory" : "text-cream/75 group-hover:text-cream"}`}
        >
          {song.title}
        </span>
        <span className="block truncate text-[0.68rem] tracking-wide text-cream/45">
          {song.artist}
          {!song.audio && " · soon"}
        </span>
      </span>
      {active && (
        <span className="flex items-end gap-[2px]" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`w-[2px] rounded-full bg-gold/80 ${playing ? "animate-eq" : ""}`}
              style={{ height: playing ? 10 : 4, animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </span>
      )}
    </button>
  );
}