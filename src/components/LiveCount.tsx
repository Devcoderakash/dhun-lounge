import { useEffect, useState, useRef } from "react";

/**
 * Simulates a realistic live‑viewer count that fluctuates naturally.
 *
 * — Starts at a fixed base on the server to avoid hydration mismatch,
 *   then randomizes once mounted on the client.
 * — Every 3‑6 seconds the count drifts by ±1‑3
 * — Clamped so it never drops below 2 or rises above 30
 *
 * The result feels organic: a small café with a handful of listeners.
 */
export function LiveCount() {
  const [count, setCount] = useState(7);
  const countRef = useRef(count);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCount(Math.floor(Math.random() * 11) + 4);
  }, []);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    if (!mounted) return;

    const drift = () => {
      const delta = Math.floor(Math.random() * 3) + 1;
      const direction = Math.random() > 0.5 ? 1 : -1;
      setCount((prev) => Math.min(30, Math.max(2, prev + delta * direction)));
    };

    const schedule = () => {
      const delay = 3000 + Math.random() * 3000; // 3–6 s
      return setTimeout(() => {
        drift();
        timerRef.current = schedule();
      }, delay);
    };

    const timerRef: { current: ReturnType<typeof setTimeout> | null } = {
      current: schedule(),
    };

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [mounted]);

  return (
    <span className="inline-flex items-center gap-1.5 text-[0.72rem] tracking-wide text-cream/55">
      <span className="relative flex h-[6px] w-[6px]">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
        <span className="relative inline-flex h-[6px] w-[6px] rounded-full bg-emerald-400" />
      </span>
      <span className="tabular-nums">{count}</span> listening
    </span>
  );
}
