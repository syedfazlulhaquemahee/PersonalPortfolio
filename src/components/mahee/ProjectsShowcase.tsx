import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

const PROJECTS = [
  {
    n: "01", tag: "Flagship", year: "2025 —",
    title: "Skairova",
    sub: "AI-native flight booking",
    body: "Turns natural language — 'cheapest red-eye to LA next Friday under $300' — into a bookable itinerary. Founded solo, raised $25K angel.",
    stack: ["Next.js", "Node", "LLMs", "Postgres", "Payments"],
    href: "https://skairova.com", github: "https://github.com/syedmahee",
    accent: ["#5b8cff", "#8a63ff"],
    mock: "search",
  },
  {
    n: "02", tag: "Featured", year: "2025",
    title: "Warehouse OS",
    sub: "An operating system for the warehouse",
    body: "Inventory, purchasing, distribution and exec intelligence unified into one real-time platform. AI ranks operational actions by business impact.",
    stack: ["React", "TypeScript", "AI Ops", "12 modules"],
    href: "https://warehouse-operating-system-prototyp.vercel.app/",
    accent: ["#ffb74c", "#ff7a6b"],
    mock: "grid",
  },
  {
    n: "03", tag: "Internal", year: "2025",
    title: "Adele",
    sub: "AI chatbot for Adelphi University",
    body: "Retrieval-augmented assistant used across a real university — courseware, registration, and knowledge across academic tools.",
    stack: ["Python", "RAG", "OpenAI", "Postgres"],
    href: "https://adelphi.edu",
    accent: ["#43d17a", "#5be3a3"],
    mock: "chat",
  },
];

export function ProjectsShowcase() {
  return (
    <section id="work" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p className="text-mono text-mist">◈ Selected work</p>
            <h2 className="text-display mt-4 text-4xl md:text-6xl lg:text-7xl max-w-3xl">
              Products built end-to-end.
            </h2>
          </div>
          <p className="text-mist max-w-sm">
            Every project shipped. Every one used. Slide through the case studies below.
          </p>
        </div>

        <div className="mt-16 flex flex-col gap-20 md:gap-32">
          {PROJECTS.map((p, i) => (
            <ProjectSlide key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectSlide({ p, i }: { p: (typeof PROJECTS)[number]; i: number }) {
  const reverse = i % 2 === 1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`grid gap-8 lg:gap-16 items-center lg:grid-cols-12 ${reverse ? "lg:[direction:rtl]" : ""}`}
    >
      <div className="lg:col-span-7 [direction:ltr]">
        <div className="relative aspect-[16/10] rounded-3xl overflow-hidden glass glow-ring">
          <div className="absolute inset-0 opacity-40"
            style={{ background: `radial-gradient(circle at 30% 20%, ${p.accent[0]}55, transparent 60%), radial-gradient(circle at 80% 90%, ${p.accent[1]}44, transparent 60%)` }} />
          <div className="absolute inset-6 md:inset-10 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden">
            {p.mock === "search" && <SearchMock accent={p.accent[0]} />}
            {p.mock === "grid" && <GridMock accent={p.accent[0]} />}
            {p.mock === "chat" && <ChatMock accent={p.accent[0]} />}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 [direction:ltr]">
        <div className="flex items-center gap-3 text-mono text-mist">
          <span className="text-white">{p.n}</span>
          <span className="h-px w-8 bg-white/20" />
          <span>{p.tag} · {p.year}</span>
        </div>
        <h3 className="text-display mt-6 text-4xl md:text-5xl lg:text-6xl">
          {p.title}
        </h3>
        <p className="mt-3 text-lg md:text-xl text-white/80">{p.sub}</p>
        <p className="mt-6 text-mist leading-relaxed max-w-lg">{p.body}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s} className="text-mono text-mist px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]">{s}</li>
          ))}
        </ul>

        <div className="mt-8 flex items-center gap-3">
          <a href={p.href} target="_blank" rel="noreferrer" data-cursor="OPEN"
             className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white"
             style={{ background: `linear-gradient(120deg,${p.accent[0]},${p.accent[1]})` }}>
            Live demo <ArrowUpRight className="size-4" />
          </a>
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" data-cursor="VISIT"
               className="glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-white/90 hover:bg-white/10">
              <Github className="size-4" /> Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function SearchMock({ accent }: { accent: string }) {
  return (
    <div className="h-full w-full p-4 md:p-6 flex flex-col gap-3">
      <div className="flex gap-1.5"><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /></div>
      <div className="glass rounded-xl px-4 py-3 text-sm text-white/90 flex items-center justify-between">
        <span>Cheapest red-eye JFK → LAX next Fri, under $300</span>
        <span className="text-xs px-2 py-1 rounded-full text-white" style={{ background: accent }}>Search</span>
      </div>
      <div className="grid grid-cols-3 gap-3 flex-1">
        {[0,1,2].map(k => (
          <div key={k} className="glass rounded-xl p-3 text-xs">
            <div className="text-white text-lg font-semibold">${268 + k*12}</div>
            <div className="text-mist mt-1">1 stop · 6h {12+k}m</div>
            <div className="mt-2 h-1 rounded-full bg-white/10">
              <div className="h-1 rounded-full" style={{ width: `${40 + k*20}%`, background: accent }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function GridMock({ accent }: { accent: string }) {
  return (
    <div className="h-full w-full p-3 md:p-4 grid grid-cols-4 grid-rows-3 gap-2">
      {Array.from({ length: 12 }).map((_, k) => (
        <div key={k} className="glass rounded-md p-2 text-[10px] text-mist">
          <div className="text-mono text-white/70">MOD {String(k+1).padStart(2,"0")}</div>
          <div className="mt-1 h-1 rounded-full bg-white/10">
            <div className="h-1 rounded-full" style={{ width: `${(k*13)%90+10}%`, background: accent }} />
          </div>
        </div>
      ))}
    </div>
  );
}
function ChatMock({ accent }: { accent: string }) {
  return (
    <div className="h-full w-full p-4 md:p-6 flex flex-col gap-2 justify-end">
      <div className="glass rounded-xl px-4 py-2.5 text-sm text-white w-4/5">Where do I add a course?</div>
      <div className="rounded-xl px-4 py-2.5 text-sm text-white w-11/12" style={{ background: `linear-gradient(120deg,${accent},#5be3a3)` }}>
        Under My Adelphi → Registration → Add Courses. I can walk you through it.
      </div>
      <div className="glass rounded-xl px-4 py-2.5 text-sm text-white w-3/5">Thanks!</div>
    </div>
  );
}
