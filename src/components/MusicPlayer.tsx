import { useCallback, useRef } from "react";
import { Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward } from "lucide-react";
import { CoverArt } from "./CoverArt";
import { formatTime, type AudioPlayer } from "@/hooks/useAudioPlayer";

export function MusicPlayer({ player }: { player: AudioPlayer }) {
  const barRef = useRef<HTMLDivElement>(null);
  const pct = player.duration ? (player.progress / player.duration) * 100 : 0;

  const seekAt = useCallback(
    (clientX: number) => {
      const el = barRef.current;
      if (!el || !player.duration) return;
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      player.seek(ratio * player.duration);
    },
    [player],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    seekAt(e.clientX);
    const move = (ev: PointerEvent) => seekAt(ev.clientX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <div className="glass flex w-[92vw] max-w-[540px] items-center gap-3.5 rounded-[22px] px-4 py-3">
      <CoverArt song={player.current} size={48} round spinning={player.isPlaying} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[0.85rem] text-ivory">{player.current.title}</p>
            <p className="truncate text-[0.68rem] text-cream/50">{player.current.artist}</p>
          </div>
          <span className="shrink-0 text-[0.62rem] text-cream/45 tabular-nums">
            {formatTime(player.progress)} / {formatTime(player.duration)}
          </span>
        </div>
        <div
          ref={barRef}
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(player.duration)}
          aria-valuenow={Math.round(player.progress)}
          onPointerDown={onPointerDown}
          className="group mt-2 cursor-pointer py-1.5"
        >
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gold/85 transition-[width] duration-200 ease-linear"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={player.toggleShuffle}
          aria-label="Shuffle"
          aria-pressed={player.shuffle}
          title={player.shuffle ? "Shuffle on" : "Shuffle off"}
          className={`icon-btn p-2 transition-colors duration-300 ${player.shuffle ? "text-gold" : "text-cream/50"}`}
        >
          <Shuffle size={15} />
        </button>
        <button type="button" onClick={player.prev} aria-label="Previous song" className="icon-btn p-2">
          <SkipBack size={16} />
        </button>
        <button
          type="button"
          onClick={player.toggle}
          aria-label={player.isPlaying ? "Pause" : "Play"}
          className="icon-btn rounded-full border border-white/15 bg-white/10 p-2.5"
        >
          {player.isPlaying ? <Pause size={17} /> : <Play size={17} />}
        </button>
        <button type="button" onClick={player.next} aria-label="Next song" className="icon-btn p-2">
          <SkipForward size={16} />
        </button>
        <button
          type="button"
          onClick={player.cycleRepeat}
          aria-label={`Repeat: ${player.repeat}`}
          title={player.repeat === "one" ? "Repeat one" : player.repeat === "all" ? "Repeat all" : "Repeat off"}
          className={`icon-btn p-2 transition-colors duration-300 ${player.repeat === "off" ? "text-cream/50" : "text-gold"}`}
        >
          {player.repeat === "one" ? <Repeat1 size={15} /> : <Repeat size={15} />}
        </button>
      </div>
    </div>
  );
}