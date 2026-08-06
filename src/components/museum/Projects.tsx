import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    n: "01",
    title: "Skairova",
    sub: "AI flight booking, end-to-end",
    year: "2025 —",
    tag: "Flagship",
    body: "Turns natural-language search — 'cheapest red-eye to LA next Friday under $300' — into a real bookable itinerary. Founded and built solo. Raised $25K angel.",
    stack: ["Next.js", "Node", "LLMs", "Postgres", "Payments"],
    href: "https://skairova.com",
    accent: "#2d6bff",
  },
  {
    n: "02",
    title: "Warehouse OS",
    sub: "An operating system for the warehouse",
    year: "2025",
    tag: "Featured",
    body: "Unifies inventory, purchasing, distribution and executive intelligence into one real-time platform. An AI layer ranks operational actions by business impact — decision-support, not a report.",
    stack: ["React", "TypeScript", "AI Ops", "12 modules"],
    href: "https://warehouse-operating-system-prototyp.vercel.app/",
    accent: "#c9a84c",
  },
  {
    n: "03",
    title: "Adele",
    sub: "AI chatbot for Adelphi University",
    year: "2025",
    tag: "Internal",
    body: "Retrieval-augmented assistant that answers student and faculty questions across academic tools, courseware, and internal knowledge. Shipped and used across a real university.",
    stack: ["Python", "RAG", "OpenAI", "Postgres"],
    href: "https://adelphi.edu",
    accent: "#0d7a5f",
  },
];

export function Projects() {
  return (
    <section
      id="projects"
      className="relative py-32 md:py-48"
      aria-label="Project gallery"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="text-mono text-slate hall-eyebrow">Hall 02 · Projects</p>
        <h2 className="text-display mt-8 text-4xl md:text-6xl lg:text-7xl max-w-4xl">
          Pedestals in a vast, quiet room. Each holds one thing I actually shipped.
        </h2>

        <div className="mt-20 grid gap-16 md:gap-24">
          {PROJECTS.map((p, i) => (
            <Pedestal key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Pedestal({
  p,
  i,
}: {
  p: (typeof PROJECTS)[number];
  i: number;
}) {
  const reverse = i % 2 === 1;
  return (
    <motion.a
      href={p.href}
      target="_blank"
      rel="noreferrer"
      data-magnetic
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`group grid gap-10 lg:gap-16 lg:grid-cols-12 items-center ${
        reverse ? "lg:[direction:rtl]" : ""
      }`}
    >
      {/* Pedestal / preview */}
      <div className="lg:col-span-7 [direction:ltr]">
        <div className="relative aspect-[16/11] rounded-2xl overflow-hidden bg-white border border-hairline kinetic-shadow">
          {/* base pedestal ellipse */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(0,0,0,0.06), transparent 60%), linear-gradient(180deg,#ffffff 0%,#f7f7f5 100%)",
            }}
          />

          {/* holographic preview */}
          <motion.div
            className="absolute inset-x-[10%] top-[12%] bottom-[26%] rounded-xl overflow-hidden border border-hairline bg-white"
            whileHover={{ y: -6, rotate: 0 }}
            initial={{ rotate: reverse ? 1.5 : -1.5 }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}
          >
            <MockPreview idx={i} accent={p.accent} title={p.title} />
          </motion.div>

          {/* pedestal caption strip */}
          <div className="absolute inset-x-0 bottom-0 h-16 border-t border-hairline bg-white/70 backdrop-blur flex items-center justify-between px-6 text-mono text-slate">
            <span>Pedestal · {p.n}</span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full" style={{ background: p.accent }} />
              Live
            </span>
          </div>
        </div>
      </div>

      {/* Placard */}
      <div className="lg:col-span-5 [direction:ltr]">
        <div className="flex items-center gap-3 text-mono text-slate">
          <span className="text-ink">{p.n}</span>
          <span className="h-px w-8 bg-ink/30" />
          <span>{p.tag} · {p.year}</span>
        </div>

        <h3 className="text-display mt-6 text-4xl md:text-5xl lg:text-6xl text-ink group-hover:italic transition-all duration-500">
          {p.title}
        </h3>
        <p className="mt-3 text-lg md:text-xl text-ink/80">{p.sub}</p>
        <p className="mt-6 text-slate leading-relaxed max-w-lg">{p.body}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li
              key={s}
              className="text-mono px-3 py-1.5 rounded-full border border-hairline text-slate group-hover:border-ink/40 transition-colors"
            >
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-8 inline-flex items-center gap-2 text-ink">
          <span className="text-sm font-medium">Enter exhibit</span>
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </motion.a>
  );
}

function MockPreview({ idx, accent, title }: { idx: number; accent: string; title: string }) {
  if (idx === 0) {
    return (
      <div className="h-full w-full p-4 flex flex-col gap-3 bg-white">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="size-2 rounded-full bg-ink/10" />
            <span className="size-2 rounded-full bg-ink/10" />
            <span className="size-2 rounded-full bg-ink/10" />
          </div>
          <div className="text-mono text-slate">skairova.com</div>
        </div>
        <div className="rounded-lg border border-hairline p-3 flex items-center justify-between">
          <span className="text-sm text-slate">JFK → LAX · Fri · under $300</span>
          <span className="text-xs px-2 py-1 rounded-full text-white" style={{ background: accent }}>Search</span>
        </div>
        <div className="grid grid-cols-3 gap-2 flex-1">
          {[0, 1, 2].map((k) => (
            <div key={k} className="rounded-lg border border-hairline p-2 text-[10px] text-slate">
              <div className="font-medium text-ink">${268 + k * 12}</div>
              <div>1 stop · 6h {12 + k}m</div>
              <div className="mt-2 h-1 rounded-full bg-ink/10">
                <div className="h-1 rounded-full" style={{ width: `${40 + k * 20}%`, background: accent }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (idx === 1) {
    return (
      <div className="h-full w-full p-3 grid grid-cols-4 grid-rows-3 gap-2 bg-white">
        {Array.from({ length: 12 }).map((_, k) => (
          <div
            key={k}
            className="rounded-md border border-hairline p-2 text-[9px] text-slate"
            style={{ background: k === 5 ? "#fff8e1" : "#fff" }}
          >
            <div className="text-mono">MOD {String(k + 1).padStart(2, "0")}</div>
            <div className="mt-1 h-1 rounded-full bg-ink/10">
              <div
                className="h-1 rounded-full"
                style={{ width: `${(k * 13) % 90 + 10}%`, background: accent }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="h-full w-full p-4 flex flex-col gap-2 bg-white">
      <div className="text-mono text-slate">{title}</div>
      <div className="flex-1 rounded-lg border border-hairline p-3 space-y-2 overflow-hidden">
        <div className="rounded-md bg-ink/5 px-3 py-2 text-xs text-ink w-4/5">Where do I add a course?</div>
        <div
          className="rounded-md px-3 py-2 text-xs text-white w-11/12"
          style={{ background: accent }}
        >
          Under My Adelphi → Registration → Add Courses. I can walk you through it.
        </div>
        <div className="rounded-md bg-ink/5 px-3 py-2 text-xs text-ink w-3/5">Thanks!</div>
      </div>
    </div>
  );
}
