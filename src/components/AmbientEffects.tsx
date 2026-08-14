import { useMemo } from "react";

export function AmbientEffects({ active }: { active: boolean }) {
  const motes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: (i * 37) % 100,
        top: (i * 61) % 100,
        size: 2 + ((i * 7) % 4),
        delay: (i * 1.7) % 14,
        dur: 18 + ((i * 5) % 14),
      })),
    [],
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-[5] transition-opacity duration-1000"
      style={{ opacity: active ? 1 : 0.25 }}
      aria-hidden
    >
      {motes.map((m, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-dust animate-mote"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: m.size,
            height: m.size,
            animationDelay: `${m.delay}s`,
            animationDuration: `${m.dur}s`,
          }}
        />
      ))}
    </div>
  );
}