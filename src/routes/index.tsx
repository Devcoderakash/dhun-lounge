import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { CafeBackground } from "@/components/CafeBackground";
import { AmbientEffects } from "@/components/AmbientEffects";
import { CafeBrand } from "@/components/CafeBrand";
import { Playlist } from "@/components/Playlist";
import { MobilePlaylist } from "@/components/MobilePlaylist";
import { MusicPlayer } from "@/components/MusicPlayer";
import { LocalTime, TopControls } from "@/components/TopControls";
import { InfoButton } from "@/components/InfoButton";
import { LiveCount } from "@/components/LiveCount";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dhun Café — some songs become memories" },
      {
        name: "description",
        content:
          "A cozy virtual café for nostalgic Hindi and indie songs. Sit in your corner, press play, and let the evening play out.",
      },
      { property: "og:title", content: "Dhun Café — some songs become memories" },
      {
        property: "og:description",
        content: "A cinematic café corner for nostalgic Hindi and indie music.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const player = useAudioPlayer();
  const [entered, setEntered] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "Space") {
        e.preventDefault();
        player.toggle();
      } else if (e.code === "ArrowRight") {
        player.seek(Math.min(player.duration, player.progress + 5));
      } else if (e.code === "ArrowLeft") {
        player.seek(Math.max(0, player.progress - 5));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [player]);

  const enter = () => {
    setEntered(true);
    player.play();
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <CafeBackground playing={player.isPlaying} />
      <AmbientEffects active={player.isPlaying} />

      <div className="absolute top-6 left-6 z-20 animate-rise-in sm:top-8 sm:left-8 flex items-center gap-3">
        <LocalTime />
        <span className="text-cream/25">·</span>
        <LiveCount />
      </div>
      <div
        className="absolute top-5 right-5 z-20 animate-rise-in sm:top-7 sm:right-7"
        style={{ animationDelay: "120ms" }}
      >
        <TopControls player={player} onTogglePlaylist={() => setSheetOpen((v) => !v)} />
      </div>

      {!entered && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6">
          <div className="animate-rise-in">
            <CafeBrand />
          </div>
          <button
            type="button"
            onClick={enter}
            aria-label="Enter the café and start the music"
            className="glass icon-btn mt-10 flex animate-rise-in items-center gap-3 rounded-full px-6 py-3"
            style={{ animationDelay: "280ms" }}
          >
            <Play size={15} />
            <span className="text-[0.7rem] tracking-[0.28em] uppercase">Enter Café</span>
          </button>
        </div>
      )}

      {entered && (
        <>
          <div className="absolute inset-0 z-10 flex items-center justify-center px-6 pb-24">
            <div className="animate-rise-in lg:ml-64">
              <CafeBrand />
            </div>
          </div>

          <div
            className="absolute top-1/2 left-8 z-20 hidden w-[300px] max-h-[66vh] -translate-y-1/2 animate-rise-in lg:flex"
            style={{ animationDelay: "160ms" }}
          >
            <Playlist player={player} className="max-h-[66vh] w-full" />
          </div>

          <div
            className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 animate-rise-in"
            style={{ animationDelay: "320ms" }}
          >
            <MusicPlayer player={player} />
          </div>

          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="glass icon-btn absolute bottom-30 left-1/2 z-20 -translate-x-1/2 rounded-full px-4 py-2 text-[0.65rem] tracking-[0.24em] uppercase lg:hidden"
          >
            ♪ Playlist
          </button>

          <MobilePlaylist player={player} open={sheetOpen} onClose={() => setSheetOpen(false)} />
        </>
      )}

      <InfoButton />
    </main>
  );
}
