import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const MEMORIES = [
  {
    year: "1998",
    place: "Bangladesh",
    title: "Where the story starts",
    body: "Born in Bangladesh. Grew up around markets, mosques, and a family that made me believe I could out-think any problem.",
  },
  {
    year: "2015",
    place: "First flight",
    title: "Moving abroad",
    body: "Left home for a country I'd only seen on a map. New language, new weather, and the exact feeling that would later become Skairova.",
  },
  {
    year: "2019",
    place: "Terminal",
    title: "Learning to code",
    body: "Wrote my first line of Python and realized software is just the ability to bend systems until they behave.",
  },
  {
    year: "2022",
    place: "Adelphi University",
    title: "Computer Science",
    body: "Formal CS, algorithms, systems, and late-night debugging with people I now call lifelong collaborators.",
  },
  {
    year: "2024",
    place: "Bridges to Adelphi",
    title: "Leadership",
    body: "Supervised peer coaches and mentored 30+ neurodiverse CS students. Learned that patience is a technical skill.",
  },
  {
    year: "2025",
    place: "Skairova",
    title: "Building products",
    body: "Founded Skairova. Raised $25K angel. Turned an idea into a real, bookable, AI-native flight platform.",
  },
  {
    year: "2026 →",
    place: "New York",
    title: "The future",
    body: "Full-time roles, AI-first products, and the next thing worth building end-to-end.",
  },
];

export function AboutGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 md:py-48 bg-paper-2"
      aria-label="About gallery"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 mb-16">
        <p className="text-mono text-slate hall-eyebrow">Hall 01 · Gallery</p>
        <h2 className="text-display mt-8 text-4xl md:text-6xl lg:text-7xl max-w-4xl">
          Memories, framed and hung. Walk close to any of them — they open.
        </h2>
      </div>

      {/* horizontal wall */}
      <div className="relative overflow-hidden">
        <motion.div style={{ x }} className="flex gap-6 md:gap-10 px-6 md:px-16 will-change-transform">
          {MEMORIES.map((m, i) => (
            <Frame key={m.title} m={m} i={i} />
          ))}
        </motion.div>

        {/* subtle floor line */}
        <div className="mt-6 mx-6 md:mx-16 h-px bg-hairline" />
        <div className="mt-2 mx-6 md:mx-16 flex justify-between text-mono text-slate">
          <span>← Beginning</span>
          <span>Present →</span>
        </div>
      </div>
    </section>
  );
}

function Frame({ m, i }: { m: (typeof MEMORIES)[number]; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group relative shrink-0 w-[78vw] md:w-[440px] h-[520px] rounded-2xl bg-white border border-hairline soft-shadow overflow-hidden"
    >
      {/* frame plate at top */}
      <div className="p-6 flex items-center justify-between text-mono text-slate border-b border-hairline">
        <span>{m.year}</span>
        <span>{m.place}</span>
      </div>

      {/* Artwork area — abstract composition */}
      <div className="relative h-[260px] overflow-hidden">
        <ArtworkFor idx={i} />
      </div>

      {/* label */}
      <div className="p-6 md:p-8">
        <h3 className="text-display text-2xl md:text-3xl text-ink">{m.title}</h3>
        <p className="mt-3 text-slate leading-relaxed">{m.body}</p>
      </div>

      {/* hover accent */}
      <motion.div
        className="absolute inset-x-6 bottom-3 h-px bg-accent-blue origin-left"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
      />
    </motion.article>
  );
}

/** Simple, elegant, framer-motion-safe SVG "artworks" — one per memory. */
function ArtworkFor({ idx }: { idx: number }) {
  const bg = ["#f7f7f5", "#eef1f5", "#f0ebe3", "#e8edf3", "#efeae2", "#e6eaf0", "#f2f0ea"][idx % 7];
  return (
    <div className="absolute inset-0" style={{ background: bg }}>
      <svg viewBox="0 0 440 260" className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id={`g${idx}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#101010" stopOpacity="0.06" />
            <stop offset="1" stopColor="#2d6bff" stopOpacity="0.14" />
          </linearGradient>
        </defs>

        {idx % 4 === 0 && (
          <>
            <circle cx="220" cy="130" r="90" fill={`url(#g${idx})`} />
            <circle cx="220" cy="130" r="60" fill="none" stroke="#101010" strokeOpacity="0.2" />
            <circle cx="220" cy="130" r="30" fill="#2d6bff" fillOpacity="0.8" />
          </>
        )}
        {idx % 4 === 1 && (
          <>
            {Array.from({ length: 18 }).map((_, k) => (
              <rect
                key={k}
                x={40 + k * 20}
                y={40 + (k % 3) * 20}
                width="8"
                height={80 + (k % 5) * 30}
                fill="#101010"
                fillOpacity={0.05 + (k % 6) * 0.05}
              />
            ))}
            <line x1="30" y1="220" x2="410" y2="220" stroke="#101010" strokeOpacity="0.4" />
          </>
        )}
        {idx % 4 === 2 && (
          <>
            <path
              d="M20 220 Q 130 40, 220 130 T 420 60"
              fill="none"
              stroke="#101010"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />
            <path
              d="M20 200 Q 140 90, 220 150 T 420 90"
              fill="none"
              stroke="#2d6bff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <circle cx="420" cy="90" r="6" fill="#2d6bff" />
          </>
        )}
        {idx % 4 === 3 && (
          <>
            <polygon points="220,30 340,220 100,220" fill={`url(#g${idx})`} />
            <polygon
              points="220,70 300,210 140,210"
              fill="none"
              stroke="#101010"
              strokeOpacity="0.4"
            />
            <circle cx="220" cy="150" r="8" fill="#2d6bff" />
          </>
        )}
      </svg>

      {/* light glare */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(115deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 40%)",
        }}
      />
    </div>
  );
}
