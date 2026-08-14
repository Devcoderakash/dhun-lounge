import { X } from "lucide-react";
import { Playlist } from "./Playlist";
import type { AudioPlayer } from "@/hooks/useAudioPlayer";

export function MobilePlaylist({
  player,
  open,
  onClose,
}: {
  player: AudioPlayer;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={`fixed inset-0 z-30 lg:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-400 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <div
        className={`absolute inset-x-3 bottom-3 transition-transform duration-500 ease-out ${
          open ? "translate-y-0" : "translate-y-[110%]"
        }`}
      >
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close playlist"
            className="glass icon-btn absolute -top-12 right-0 rounded-full p-2.5"
          >
            <X size={16} />
          </button>
          <Playlist player={player} className="max-h-[58vh]" />
        </div>
      </div>
    </div>
  );
}