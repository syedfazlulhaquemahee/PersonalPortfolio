import { useMemo } from "react";
import { WAYPOINTS } from "@/data/waypoints";

type Props = { activeIndex: number };

/** Animated SVG route map — mobile fallback for the WebGL globe. */
export function MobileRouteMap({ activeIndex }: Props) {
  const W = 320, H = 220;

  const pts = useMemo(() => {
    // Equirectangular projection into the SVG box, padded.
    const pad = 20;
    return WAYPOINTS.map((wp) => {
      const [lat, lon] = wp.coord;
      const x = pad + ((lon + 180) / 360) * (W - pad * 2);
      const y = pad + ((90 - lat) / 180) * (H - pad * 2);
      return { x, y, ...wp };
    });
  }, []);

  const pathD = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const totalLen = 1200; // approximation for dash animation

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-auto"
      role="img"
      aria-label="Route map of portfolio waypoints"
    >
      {/* graticule */}
      <g stroke="rgba(27,36,48,0.10)" strokeWidth="0.5">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1={0} x2={W} y1={(H / 6) * i} y2={(H / 6) * i} />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} y1={0} y2={H} x1={(W / 8) * i} x2={(W / 8) * i} />
        ))}
      </g>

      {/* route */}
      <path
        d={pathD}
        fill="none"
        stroke="var(--airspace)"
        strokeWidth="1.25"
        strokeDasharray={totalLen}
        strokeDashoffset={totalLen - totalLen * ((activeIndex + 1) / WAYPOINTS.length)}
        style={{ transition: "stroke-dashoffset 600ms var(--ease-out)" }}
      />
      <path d={pathD} fill="none" stroke="rgba(27,36,48,0.25)" strokeWidth="0.5" />

      {/* waypoints */}
      {pts.map((p, i) => {
        const active = i === activeIndex;
        return (
          <g key={p.id}>
            <circle
              cx={p.x}
              cy={p.y}
              r={active ? 4 : 2.5}
              fill={active ? "var(--airspace)" : "transparent"}
              stroke={active ? "var(--airspace)" : "var(--ink)"}
              strokeWidth="1"
            />
            {active && (
              <circle
                cx={p.x}
                cy={p.y}
                r={8}
                fill="none"
                stroke="var(--airspace)"
                strokeWidth="0.75"
                opacity="0.6"
              />
            )}
            <text
              x={p.x + 6}
              y={p.y - 4}
              fontFamily="Martian Mono, monospace"
              fontSize="6"
              letterSpacing="0.12em"
              fill={active ? "var(--airspace)" : "var(--ink-soft)"}
            >
              {p.fix}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
