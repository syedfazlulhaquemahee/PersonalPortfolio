/** Chart-style SVG still frame — shown while the 3D canvas loads. */
export function GlobeStill() {
  const cx = 200, cy = 200, r = 140;
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden>
      <defs>
        <radialGradient id="rim" cx="50%" cy="50%" r="50%">
          <stop offset="80%" stopColor="var(--night)" />
          <stop offset="100%" stopColor="var(--classb)" stopOpacity="0.25" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r + 8} fill="url(#rim)" />
      <circle cx={cx} cy={cy} r={r} fill="var(--night)" stroke="var(--ink)" strokeWidth="0.75" />
      {/* meridians */}
      {Array.from({ length: 6 }).map((_, i) => {
        const rx = (r * Math.cos((i / 6) * Math.PI)).toFixed(1);
        return (
          <ellipse
            key={`m${i}`}
            cx={cx}
            cy={cy}
            rx={Math.abs(Number(rx)) || 1}
            ry={r}
            fill="none"
            stroke="rgba(228,231,228,0.18)"
            strokeWidth="0.5"
          />
        );
      })}
      {/* parallels */}
      {[-60, -30, 0, 30, 60].map((lat) => (
        <ellipse
          key={`p${lat}`}
          cx={cx}
          cy={cy - (lat / 90) * r * 0.9}
          rx={r * Math.cos((lat / 90) * (Math.PI / 3))}
          ry={4}
          fill="none"
          stroke="rgba(228,231,228,0.15)"
          strokeWidth="0.5"
        />
      ))}
    </svg>
  );
}
