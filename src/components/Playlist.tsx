import { PlaylistItem } from "./PlaylistItem";
import type { AudioPlayer } from "@/hooks/useAudioPlayer";

export function Playlist({ player, className = "" }: { player: AudioPlayer; className?: string }) {
  return (
    <section
      aria-label="Playlist"
      className={`glass flex flex-col rounded-[22px] p-4 ${className}`}
    >
      <header className="px-1.5 pb-3">
        <h2 className="text-[0.7rem] tracking-[0.3em] text-ivory/90 uppercase">Now Playing</h2>
        <p className="mt-1 text-[0.68rem] text-cream/45 italic">your evening soundtrack</p>
      </header>
      <div className="no-scrollbar flex-1 space-y-1 overflow-y-auto scroll-smooth">
        {player.songs.map((song, i) => (
          <PlaylistItem
            key={song.id}
            song={song}
            active={i === player.index}
            playing={player.isPlaying}
            onSelect={() => player.select(i)}
          />
        ))}
      </div>
    </section>
  );
}