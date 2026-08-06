import { motion } from "framer-motion";

const ARCS = [
  { from: [200, 260], to: [380, 180] },
  { from: [200, 260], to: [140, 130] },
  { from: [200, 260], to: [420, 300] },
  { from: [200, 260], to: [80, 220] },
  { from: [200, 260], to: [300, 90] },
  { from: [200, 260], to: [340, 360] },
];

const METRICS = [
  { k: "Angel raised", v: "$25K" },
  { k: "Role", v: "Software Engineer" },
  { k: "Stack", v: "Next · Node · LLM" },
  { k: "Live", v: "skairova.com" },
];

export function SkairovaHall() {
  return (
    <section
      id="skairova"
      className="relative py-32 md:py-48 marble border-y border-hairline overflow-hidden"
      aria-label="Skairova exhibition"
    >
      {/* skylight */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-[50%]"
        style={{
          background:
            "radial-gradient(ellipse 40% 100% at 50% 0%, rgba(45,107,255,0.10), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-[1400px] px-6 md:px-10 relative">
        <p className="text-mono text-slate hall-eyebrow">Hall 03 · Flagship exhibition</p>
        <h2 className="text-display mt-8 text-5xl md:text-7xl lg:text-8xl">
          <em className="italic font-normal text-accent-blue">Skairova.</em>{" "}
          <span className="text-ink">The room I built.</span>
        </h2>
        <p className="mt-6 max-w-xl text-slate text-lg leading-relaxed">
          An AI-native flight booking platform. Search by intent, book in seconds, and
          get a companion that actually understands the trip you're trying to take.
        </p>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 items-center">
          {/* Globe */}
          <div className="lg:col-span-7 relative aspect-square rounded-2xl bg-white border border-hairline overflow-hidden kinetic-shadow">
            <Globe />
            <div className="absolute top-4 left-4 text-mono text-slate">Live · flight paths</div>
            <div className="absolute bottom-4 right-4 text-mono text-slate flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent-blue animate-pulse" />
              1,284 searches / hr
            </div>
          </div>

          {/* Booking UI */}
          <div className="lg:col-span-5 space-y-6">
            <BookingUI />
            <div className="grid grid-cols-2 gap-px bg-hairline rounded-2xl overflow-hidden border border-hairline">
              {METRICS.map((m) => (
                <div key={m.k} className="bg-white p-5">
                  <div className="text-mono text-slate">{m.k}</div>
                  <div className="mt-2 text-display text-xl md:text-2xl text-ink">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Architecture strip */}
        <div className="mt-20 grid gap-4 md:grid-cols-4">
          {[
            ["Intent layer", "LLM parses natural-language trips"],
            ["Retrieval", "Live inventory from GDS + partners"],
            ["Ranking", "Price · time · comfort weighting"],
            ["Checkout", "Stripe · secure token flow"],
          ].map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="p-5 rounded-2xl bg-white border border-hairline"
            >
              <div className="text-mono text-slate">Layer 0{i + 1}</div>
              <div className="mt-2 text-display text-lg text-ink">{k}</div>
              <p className="mt-2 text-sm text-slate">{v}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <a
            href="https://skairova.com"
            target="_blank"
            rel="noreferrer"
            data-magnetic
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-ink text-white hover:bg-accent-blue transition-colors"
          >
            Visit skairova.com
            <span aria-hidden>↗</span>
          </a>
          <span className="text-mono text-slate">Founded by Syed Mahee · 2025</span>
        </div>
      </div>
    </section>
  );
}

function Globe() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 500 500" className="w-full h-full max-w-[560px]">
        <defs>
          <radialGradient id="globe" cx="45%" cy="40%" r="60%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#eef2f8" />
            <stop offset="1" stopColor="#dfe5ef" />
          </radialGradient>
        </defs>
        <circle cx="250" cy="250" r="180" fill="url(#globe)" />
        {/* latitudes */}
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse
            key={`lat${k}`}
            cx="250"
            cy="250"
            rx="180"
            ry={40 + k * 34}
            fill="none"
            stroke="#101010"
            strokeOpacity="0.08"
          />
        ))}
        {/* longitudes */}
        {[0, 1, 2, 3].map((k) => (
          <ellipse
            key={`lon${k}`}
            cx="250"
            cy="250"
            rx={40 + k * 44}
            ry="180"
            fill="none"
            stroke="#101010"
            strokeOpacity="0.06"
          />
        ))}
        <circle cx="250" cy="250" r="180" fill="none" stroke="#101010" strokeOpacity="0.15" />

        {/* flight arcs */}
        {ARCS.map((a, i) => {
          const midX = (a.from[0] + a.to[0]) / 2;
          const midY = (a.from[1] + a.to[1]) / 2 - 90;
          const d = `M${a.from[0]} ${a.from[1]} Q ${midX} ${midY} ${a.to[0]} ${a.to[1]}`;
          return (
            <g key={i}>
              <path
                d={d}
                fill="none"
                stroke="#2d6bff"
                strokeOpacity="0.4"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <motion.circle
                r="3"
                fill="#2d6bff"
                initial={{ offsetDistance: "0%" }}
                animate={{ offsetDistance: "100%" }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: "linear", delay: i * 0.4 }}
                style={{
                  offsetPath: `path('${d}')`,
                }}
              />
              <circle cx={a.to[0]} cy={a.to[1]} r="3" fill="#101010" />
              <circle cx={a.to[0]} cy={a.to[1]} r="6" fill="none" stroke="#2d6bff" strokeOpacity="0.5" />
            </g>
          );
        })}
        <circle cx="200" cy="260" r="4" fill="#2d6bff" />
        <circle cx="200" cy="260" r="10" fill="none" stroke="#2d6bff" strokeOpacity="0.4">
          <animate attributeName="r" from="4" to="24" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.6" to="0" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

function BookingUI() {
  return (
    <div className="rounded-2xl bg-white border border-hairline p-6 kinetic-shadow">
      <div className="flex items-center justify-between text-mono text-slate">
        <span>New search</span>
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent-blue" />
          AI on
        </span>
      </div>
      <div className="mt-4 rounded-xl bg-paper border border-hairline p-4">
        <p className="text-ink text-base leading-snug">
          "Cheapest red-eye to LA next Friday under <span className="text-accent-blue">$300</span>."
        </p>
      </div>

      <div className="mt-4 space-y-2">
        {[
          { price: "$268", route: "JFK → LAX", meta: "1 stop · 6h 12m · Spirit" },
          { price: "$284", route: "EWR → LAX", meta: "1 stop · 6h 44m · JetBlue" },
          { price: "$296", route: "LGA → BUR", meta: "Nonstop · 5h 55m · Delta" },
        ].map((r) => (
          <motion.div
            key={r.route}
            whileHover={{ x: 4 }}
            className="flex items-center justify-between p-3 rounded-xl border border-hairline hover:border-ink/30 transition-colors"
          >
            <div>
              <div className="text-ink font-medium">{r.route}</div>
              <div className="text-mono text-slate">{r.meta}</div>
            </div>
            <div className="text-display text-lg text-ink">{r.price}</div>
          </motion.div>
        ))}
      </div>

      <button
        data-magnetic
        className="mt-5 w-full py-3 rounded-full bg-accent-blue text-white text-sm font-medium hover:bg-[color:var(--accent-blue-hover)] transition-colors"
      >
        Book itinerary
      </button>
    </div>
  );
}
