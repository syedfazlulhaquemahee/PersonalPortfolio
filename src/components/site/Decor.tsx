/**
 * Decorative SVG illustrations used across sections.
 * All strokes use CSS variables so they inherit the palette.
 */
import type { CSSProperties } from "react";

export function OrbitRings({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={`pointer-events-none ${className}`}
      aria-hidden
      fill="none"
    >
      <defs>
        <linearGradient id="orbit-g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent-1)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <g className="orbit-spin-slow" style={{ transformOrigin: "200px 200px" }}>
        <ellipse cx="200" cy="200" rx="180" ry="60" stroke="url(#orbit-g1)" strokeWidth="1" />
        <circle cx="380" cy="200" r="3" fill="var(--accent-1)" />
      </g>
      <g className="orbit-spin-rev" style={{ transformOrigin: "200px 200px" }}>
        <ellipse
          cx="200"
          cy="200"
          rx="140"
          ry="140"
          stroke="var(--line)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        <circle cx="200" cy="60" r="2.5" fill="var(--accent-3)" />
      </g>
      <g className="orbit-spin-slower" style={{ transformOrigin: "200px 200px" }}>
        <ellipse cx="200" cy="200" rx="100" ry="180" stroke="var(--line)" strokeWidth="1" />
        <circle cx="200" cy="20" r="2" fill="var(--accent-2)" />
      </g>
    </svg>
  );
}

export function BlueprintGrid({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <pattern id="bp" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--line)" strokeWidth="0.4" />
        </pattern>
        <radialGradient id="bp-mask">
          <stop offset="0%" stopColor="white" stopOpacity="0.35" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="bp-m">
          <rect width="200" height="200" fill="url(#bp-mask)" />
        </mask>
      </defs>
      <rect width="200" height="200" fill="url(#bp)" mask="url(#bp-m)" />
    </svg>
  );
}

export function WavyDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 80"
      className={`w-full ${className}`}
      preserveAspectRatio="none"
      aria-hidden
      fill="none"
    >
      <defs>
        <linearGradient id="wave-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.6" />
          <stop offset="50%" stopColor="var(--accent-1)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent-3)" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      <path
        d="M0,40 C200,10 400,70 600,40 C800,10 1000,70 1200,40"
        stroke="url(#wave-g)"
        strokeWidth="1.2"
        className="dash-flow"
        strokeDasharray="6 10"
      />
      <path
        d="M0,50 C200,20 400,80 600,50 C800,20 1000,80 1200,50"
        stroke="var(--line)"
        strokeWidth="1"
      />
    </svg>
  );
}

export function CircuitLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 300"
      className={`pointer-events-none ${className}`}
      aria-hidden
      fill="none"
    >
      <g stroke="var(--line)" strokeWidth="1">
        <path
          d="M10 40 L120 40 L140 60 L140 140 L200 140 L220 160 L290 160"
          className="draw-line"
        />
        <path
          d="M10 220 L60 220 L80 200 L180 200 L200 220 L290 220"
          className="draw-line"
          style={{ animationDelay: "300ms" }}
        />
        <path
          d="M10 100 L40 100 L60 80 L100 80"
          className="draw-line"
          style={{ animationDelay: "500ms" }}
        />
      </g>
      <g fill="var(--accent-1)">
        <circle cx="120" cy="40" r="2.5" />
        <circle cx="200" cy="140" r="2.5" />
        <circle cx="180" cy="200" r="2.5" />
      </g>
      <g fill="var(--accent-2)">
        <circle cx="140" cy="60" r="2" />
        <circle cx="290" cy="160" r="3" className="pulse-dot" />
        <circle cx="290" cy="220" r="3" className="pulse-dot" style={{ animationDelay: "600ms" }} />
      </g>
    </svg>
  );
}

export function PaperPlane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={`float-y ${className}`} aria-hidden fill="none">
      <defs>
        <linearGradient id="plane-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent-1)" />
          <stop offset="100%" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <path
        d="M10 60 L110 15 L75 105 L60 70 Z"
        stroke="url(#plane-g)"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M10 60 L60 70 L75 105"
        stroke="var(--accent-1)"
        strokeWidth="1"
        fill="none"
        strokeOpacity="0.5"
      />
      <path d="M110 15 L60 70" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 3" />
    </svg>
  );
}

export function DottedGlobe({ className = "" }: { className?: string }) {
  const rings = [20, 40, 60, 80];
  return (
    <svg
      viewBox="0 0 200 200"
      className={`pointer-events-none ${className}`}
      aria-hidden
      fill="none"
    >
      <circle cx="100" cy="100" r="88" stroke="var(--line)" strokeWidth="1" />
      {rings.map((r, i) => (
        <ellipse
          key={i}
          cx="100"
          cy="100"
          rx="88"
          ry={r}
          stroke="var(--line)"
          strokeWidth="0.6"
          strokeDasharray="1 3"
        />
      ))}
      {rings.map((r, i) => (
        <ellipse
          key={`v${i}`}
          cx="100"
          cy="100"
          rx={r}
          ry="88"
          stroke="var(--line)"
          strokeWidth="0.6"
          strokeDasharray="1 3"
        />
      ))}
      <circle
        cx="100"
        cy="100"
        r="88"
        stroke="url(#globe-ring)"
        strokeWidth="1.4"
        className="orbit-spin-slow"
        style={{ transformOrigin: "100px 100px" }}
        strokeDasharray="4 200"
      />
      <defs>
        <linearGradient id="globe-ring" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent-1)" />
          <stop offset="100%" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* float-y rotates as well as drifts. Without this, an SVG group's default
   transform-origin is the viewBox centre, so off-centre pieces swing on a long
   lever arm and shoot past the edge. fill-box keeps each one spinning in place. */
const FLOAT_LOCAL: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

/* Syntax-token palette for the CodeWindow bars. */
const TOKEN = {
  keyword: "var(--accent-2)",
  string: "var(--accent-1)",
  ident: "var(--ink)",
  punct: "var(--ink-dim)",
  fn: "var(--accent-3)",
} as const;

/* Each row is an indent plus a run of [width, token] bars — an abstracted
   line of source. Widths are tuned to read as real code, not filler. */
const CODE_ROWS: Array<{ indent: number; bars: Array<[number, keyof typeof TOKEN]> }> = [
  {
    indent: 0,
    bars: [
      [22, "keyword"],
      [38, "ident"],
      [8, "punct"],
      [30, "string"],
    ],
  },
  {
    indent: 12,
    bars: [
      [18, "keyword"],
      [52, "fn"],
      [10, "punct"],
    ],
  },
  {
    indent: 24,
    bars: [
      [34, "ident"],
      [26, "string"],
      [14, "punct"],
    ],
  },
  {
    indent: 24,
    bars: [
      [20, "fn"],
      [44, "string"],
    ],
  },
  { indent: 12, bars: [[10, "punct"]] },
  {
    indent: 12,
    bars: [
      [26, "keyword"],
      [30, "ident"],
      [18, "punct"],
      [22, "string"],
    ],
  },
  { indent: 0, bars: [[8, "punct"]] },
  {
    indent: 0,
    bars: [
      [24, "keyword"],
      [40, "fn"],
    ],
  },
];

export function CodeWindow({ className = "" }: { className?: string }) {
  const rowY = (i: number) => 92 + i * 17;
  const lastRow = CODE_ROWS[CODE_ROWS.length - 1];
  const caretX = 48 + lastRow.indent + lastRow.bars.reduce((sum, [w]) => sum + w + 6, 0);

  return (
    // viewBox is padded 26 units past the artwork and overflow is left visible so
    // the float-y drift (-14px + 3deg) never clips against the box edge.
    <svg
      viewBox="-26 -26 412 352"
      className={`pointer-events-none overflow-visible ${className}`}
      aria-hidden
      fill="none"
    >
      <defs>
        <linearGradient id="code-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent-1)" stopOpacity="0.7" />
          <stop offset="55%" stopColor="var(--accent-2)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent-3)" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id="code-glow">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="code-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16161d" />
          <stop offset="100%" stopColor="var(--bg-2)" />
        </linearGradient>
      </defs>

      {/* ambient glow + slow orbit behind the panel */}
      <circle cx="180" cy="150" r="140" fill="url(#code-glow)" />
      <ellipse
        cx="180"
        cy="150"
        rx="150"
        ry="110"
        stroke="var(--line)"
        strokeWidth="1"
        strokeDasharray="3 9"
        className="orbit-spin-slower"
        style={{ transformOrigin: "180px 150px" }}
      />

      {/* editor panel */}
      <g className="float-y" style={FLOAT_LOCAL}>
        <rect x="30" y="40" width="280" height="196" rx="14" fill="url(#code-chrome)" />
        <rect
          x="30"
          y="40"
          width="280"
          height="196"
          rx="14"
          stroke="url(#code-edge)"
          strokeWidth="1.2"
        />

        {/* title bar */}
        <path d="M30 72 H310" stroke="var(--line)" strokeWidth="1" />
        <circle cx="48" cy="56" r="3.5" fill="var(--accent-3)" fillOpacity="0.8" />
        <circle cx="61" cy="56" r="3.5" fill="var(--accent-1)" fillOpacity="0.8" />
        <circle cx="74" cy="56" r="3.5" fill="var(--accent-2)" fillOpacity="0.8" />
        <text
          x="94"
          y="59"
          fill="var(--ink-dim)"
          fontSize="8"
          letterSpacing="0.12em"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          index.tsx
        </text>

        {/* gutter rule */}
        <path d="M40 82 V226" stroke="var(--line-soft)" strokeWidth="1" />

        {/* code rows — each types itself in, staggered */}
        {CODE_ROWS.map((row, i) => (
          <g key={i} className="code-type" style={{ animationDelay: `${900 + i * 90}ms` }}>
            <circle cx="35" cy={rowY(i) + 3} r="1" fill="var(--ink-dim)" fillOpacity="0.5" />
            {row.bars.map(([w, token], j) => {
              const x =
                48 + row.indent + row.bars.slice(0, j).reduce((sum, [pw]) => sum + pw + 6, 0);
              return (
                <rect
                  key={j}
                  x={x}
                  y={rowY(i)}
                  width={w}
                  height="6"
                  rx="3"
                  fill={TOKEN[token]}
                  fillOpacity={token === "punct" ? 0.45 : 0.85}
                />
              );
            })}
          </g>
        ))}

        {/* blinking caret at the end of the last line */}
        <rect
          x={caretX}
          y={rowY(CODE_ROWS.length - 1) - 1}
          width="2"
          height="8"
          rx="1"
          fill="var(--accent-1)"
          className="caret-blink"
        />
      </g>

      {/* dashed connectors out to the satellite chips */}
      <g stroke="var(--line)" strokeWidth="1" strokeDasharray="4 6" className="dash-flow">
        <path d="M310 96 H332" />
        <path d="M30 210 H14 V244" />
      </g>

      {/* satellite: JSX bracket mark */}
      <g className="float-y" style={{ ...FLOAT_LOCAL, animationDelay: "1.2s" }}>
        <rect
          x="292"
          y="18"
          width="56"
          height="42"
          rx="12"
          fill="var(--bg-2)"
          stroke="var(--line)"
        />
        <text
          x="320"
          y="45"
          textAnchor="middle"
          fill="var(--accent-1)"
          fontSize="15"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          {"</>"}
        </text>
      </g>

      {/* satellite: terminal prompt */}
      <g className="float-y" style={{ ...FLOAT_LOCAL, animationDelay: "2.4s" }}>
        <rect
          x="4"
          y="244"
          width="80"
          height="40"
          rx="10"
          fill="var(--bg-2)"
          stroke="var(--line)"
        />
        <path d="M4 258 H84" stroke="var(--line-soft)" strokeWidth="1" />
        <text
          x="16"
          y="277"
          fill="var(--accent-2)"
          fontSize="11"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          $
        </text>
        <rect
          x="28"
          y="268"
          width="30"
          height="5"
          rx="2.5"
          fill="var(--ink-soft)"
          fillOpacity="0.5"
        />
        <rect
          x="62"
          y="267"
          width="2"
          height="7"
          rx="1"
          fill="var(--accent-1)"
          className="caret-blink"
        />
      </g>

      {/* connector endpoints */}
      <circle cx="332" cy="96" r="3" fill="var(--accent-2)" className="pulse-dot" />
      <circle
        cx="14"
        cy="244"
        r="3"
        fill="var(--accent-1)"
        className="pulse-dot"
        style={{ animationDelay: "800ms" }}
      />
    </svg>
  );
}

export function CornerBracket({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
      aria-hidden
      fill="none"
    >
      <path d="M2 20 L2 2 L20 2" stroke="var(--accent-1)" strokeWidth="1.2" />
      <path d="M40 2 L58 2 L58 20" stroke="var(--accent-1)" strokeWidth="1.2" strokeOpacity="0.5" />
      <path d="M58 40 L58 58 L40 58" stroke="var(--accent-1)" strokeWidth="1.2" />
      <path d="M20 58 L2 58 L2 40" stroke="var(--accent-1)" strokeWidth="1.2" strokeOpacity="0.5" />
    </svg>
  );
}
