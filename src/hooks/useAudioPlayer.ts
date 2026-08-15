import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { songs, type Song } from "@/data/songs";

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const firstPlayable = Math.max(
    0,
    songs.findIndex((s) => s.audio),
  );
  const [index, setIndex] = useState(firstPlayable);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);
  const [repeat, setRepeat] = useState<"off" | "all" | "one">("all");
  const [shuffle, setShuffle] = useState(false);

  const current: Song = songs[index]!;

  const repeatRef = useRef(repeat);
  const shuffleRef = useRef(shuffle);
  repeatRef.current = repeat;
  shuffleRef.current = shuffle;

  const pickRandom = (i: number) => {
    const playable = songs.map((s, k) => (s.audio ? k : -1)).filter((k) => k >= 0 && k !== i);
    if (!playable.length) return i;
    return playable[Math.floor(Math.random() * playable.length)]!;
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = new Audio();
    el.preload = "metadata";
    audioRef.current = el;
    const onTime = () => setProgress(el.currentTime);
    const onMeta = () => setDuration(el.duration || 0);
    const onEnd = () => {
      if (repeatRef.current === "one") {
        el.currentTime = 0;
        void el.play();
        return;
      }
      setIndex((i) => {
        if (shuffleRef.current) return pickRandom(i);
        for (let n = 1; n <= songs.length; n++) {
          const j = (i + n) % songs.length;
          if (songs[j]?.audio) {
            if (j <= i && repeatRef.current === "off") return i;
            return j;
          }
        }
        return i;
      });
    };
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    el.addEventListener("ended", onEnd);
    return () => {
      el.pause();
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      el.removeEventListener("ended", onEnd);
    };
  }, []);

  // load source on song change
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    setProgress(0);
    setDuration(0);
    if (!current.audio) {
      el.removeAttribute("src");
      el.load();
      setIsPlaying(false);
      return;
    }
    el.src = current.audio;
    el.load();
    if (started) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    const el = audioRef.current;
    if (el) {
      el.volume = volume;
      el.muted = muted;
    }
  }, [volume, muted]);

  const play = useCallback(() => {
    const el = audioRef.current;
    if (!el || !current.audio) return;
    setStarted(true);
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [current.audio]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => (isPlaying ? pause() : play()), [isPlaying, pause, play]);

  const step = useCallback((dir: 1 | -1) => {
    setIndex((i) => {
      if (shuffleRef.current) return pickRandom(i);
      for (let n = 1; n <= songs.length; n++) {
        const j = (i + dir * n + songs.length * n) % songs.length;
        if (songs[j]?.audio) return j;
      }
      return i;
    });
  }, []);
  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => step(-1), [step]);

  const select = useCallback(
    (i: number) => {
      setStarted(true);
      if (i === index) {
        toggle();
        return;
      }
      setIndex(i);
    },
    [index, toggle],
  );

  const seek = useCallback((t: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = t;
    setProgress(t);
  }, []);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    if (v > 0) setMuted(false);
  }, []);

  return useMemo(
    () => ({
      songs,
      index,
      current,
      isPlaying,
      progress,
      duration,
      volume,
      muted,
      started,
      repeat,
      shuffle,
      cycleRepeat: () =>
        setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off")),
      toggleShuffle: () => setShuffle((s) => !s),
      play,
      pause,
      toggle,
      next,
      prev,
      select,
      seek,
      setVolume,
      setMuted,
    }),
    [
      index,
      current,
      isPlaying,
      progress,
      duration,
      volume,
      muted,
      started,
      repeat,
      shuffle,
      play,
      pause,
      toggle,
      next,
      prev,
      select,
      seek,
      setVolume,
    ],
  );
}

export type AudioPlayer = ReturnType<typeof useAudioPlayer>;

export function formatTime(s: number) {
  if (!Number.isFinite(s) || s <= 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}