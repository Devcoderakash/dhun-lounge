import { useEffect, useState } from "react";
import { Maximize2, Minimize2, Volume2, VolumeX, ListMusic } from "lucide-react";
import type { AudioPlayer } from "@/hooks/useAudioPlayer";

export function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="text-[0.75rem] tracking-[0.2em] text-cream/55 tabular-nums">{time}</span>;
}

export function TopControls({
  player,
  onTogglePlaylist,
}: {
  player: AudioPlayer;
  onTogglePlaylist: () => void;
}) {
  const [fs, setFs] = useState(false);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      setFs(false);
    } else {
      document.documentElement.requestFullscreen?.();
      setFs(true);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <div className="glass hidden items-center gap-2 rounded-full px-3 py-2 sm:flex">
        <button
          type="button"
          onClick={() => player.setMuted(!player.muted)}
          aria-label={player.muted ? "Unmute" : "Mute"}
          className="icon-btn"
        >
          {player.muted || player.volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={player.muted ? 0 : player.volume}
          onChange={(e) => player.setVolume(Number(e.target.value))}
          aria-label="Volume"
          className="slider w-16"
        />
      </div>
      <button
        type="button"
        onClick={onTogglePlaylist}
        aria-label="Toggle playlist"
        className="glass icon-btn rounded-full p-2.5 lg:hidden"
      >
        <ListMusic size={15} />
      </button>
      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label="Toggle fullscreen"
        className="glass icon-btn rounded-full p-2.5"
      >
        {fs ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
      </button>
    </div>
  );
}