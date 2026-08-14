import cafe from "@/assets/cafe.png";

export function CafeBackground({ playing }: { playing: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className={playing ? "absolute inset-[-3%] animate-cafe-drift" : "absolute inset-[-3%]"}
        style={{
          backgroundImage: `url(${cafe})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-scrim" />
      <div className="absolute inset-0 bg-vignette" />
      <div className="absolute inset-0 film-grain" />
    </div>
  );
}