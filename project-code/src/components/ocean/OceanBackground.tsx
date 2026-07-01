import { useMemo } from "react";

export function OceanBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 4 + 1,
        delay: Math.random() * 12,
        duration: 14 + Math.random() * 16,
        opacity: 0.2 + Math.random() * 0.5,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Depth gradient base */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-depth)" }} />

      {/* Subtle grid */}
      <div className="absolute inset-0 ocean-grid opacity-40" />

      {/* Light rays from surface */}
      <div className="absolute -top-20 left-1/4 h-[120vh] w-[40vw] -rotate-12 bg-gradient-to-b from-[oklch(0.85_0.14_215/0.18)] via-transparent to-transparent blur-3xl animate-light-rays" />
      <div
        className="absolute -top-20 right-1/4 h-[120vh] w-[30vw] rotate-12 bg-gradient-to-b from-[oklch(0.78_0.16_220/0.14)] via-transparent to-transparent blur-3xl animate-light-rays"
        style={{ animationDelay: "3s" }}
      />

      {/* Glow blobs (depth) */}
      <div className="absolute top-[20%] -left-40 h-[500px] w-[500px] rounded-full bg-[oklch(0.55_0.18_220/0.18)] blur-[120px] animate-wave-float" />
      <div
        className="absolute bottom-[10%] -right-40 h-[600px] w-[600px] rounded-full bg-[oklch(0.4_0.16_230/0.22)] blur-[140px] animate-wave-float"
        style={{ animationDelay: "4s" }}
      />

      {/* Floating plankton particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-[oklch(0.9_0.14_215)]"
          style={{
            left: `${p.left}%`,
            bottom: `-10px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 4}px oklch(0.85 0.16 215 / 0.7)`,
            animation: `particle-drift ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.08_0.05_250/0.7)_100%)]" />
    </div>
  );
}