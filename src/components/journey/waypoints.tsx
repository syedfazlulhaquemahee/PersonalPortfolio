import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin, ExternalLink, Mail, Linkedin, Globe, Warehouse, Github, Download, FileText } from "lucide-react";
import { LockedPhoneButton } from "@/components/PhoneRequestDialog";
import { WaypointPanel } from "./WaypointPanel";
import { Magnetic } from "./Magnetic";



const ROLES = ["Software Engineer", "Software Engineer, Skairova", "Full-Stack Developer"];

const EYEBROW = "text-[10px] font-mono uppercase tracking-[0.3em] text-[#a78bfa]";

function Label({ index, label }: { index: number; label: string }) {
  return (
    <div className={`flex items-center gap-3 ${EYEBROW} mb-6`}>
      <span className="inline-block size-1.5 rounded-full bg-[#a78bfa] shadow-[0_0_10px_#a78bfa]" />
      {String(index).padStart(2, "0")}
      <span className="h-px w-8 bg-white/20" />
      {label}
    </div>
  );
}

/* ---------------- 0 — TAKEOFF ---------------- */
export function WP0Takeoff({ total }: { total: number }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % ROLES.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <WaypointPanel index={0} total={total} side="left">
      {() => (
        <div>
          <div className={`${EYEBROW} flex items-center gap-3 mb-8`}>
            <span className="size-1.5 rounded-full bg-[#a78bfa] animate-pulse shadow-[0_0_10px_#a78bfa]" />
            Available for new work
            <span className="h-px w-8 bg-white/20" />
            <MapPin className="size-3" /> Ronkonkoma, NY
          </div>

          <h1 className="text-[clamp(3rem,9vw,8rem)] font-light tracking-tighter leading-[1] text-white">
            Syed{" "}
            <em className="not-italic bg-clip-text text-transparent bg-gradient-to-br from-[#a78bfa] via-[#8b5cf6] to-blue-400">
              Mahee
            </em>
          </h1>

          <div className="mt-8 flex items-baseline gap-3 text-xl md:text-2xl text-white/70">
            <span className="text-white/30 font-mono">{"//"}</span>
            <span className="relative overflow-hidden inline-block h-[1.4em] min-w-[18ch]">
              {ROLES.map((r, i) => (
                <motion.span
                  key={r}
                  initial={false}
                  animate={{
                    y: i === idx ? "0%" : i < idx ? "-110%" : "110%",
                    opacity: i === idx ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0 whitespace-nowrap text-white"
                >
                  {r}
                </motion.span>
              ))}
            </span>
          </div>

          <p className="mt-8 max-w-md text-sm md:text-base text-white/50 leading-relaxed">
            A builder of full-stack products and AI-powered tools. Currently founder of an AI
            flight booking platform — turning conversational search into real itineraries.
          </p>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className={`${EYEBROW} mt-16 flex items-center gap-3`}
          >
            scroll to begin the journey <ArrowDown className="size-3" />
          </motion.div>
        </div>
      )}
    </WaypointPanel>
  );
}

/* ---------------- 1 — ABOUT ---------------- */
export function WP1About({ total }: { total: number }) {
  return (
    <WaypointPanel index={1} total={total} side="right">
      {() => (
        <div>
          <Label index={1} label="About" />
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-[1.05]">
            Engineer, founder, perpetual{" "}
            <em className="not-italic text-[#a78bfa]">builder</em>.
          </h2>
          <div className="mt-10 space-y-5 text-white/60 leading-relaxed">
            <p>
              CS (Software Engineering) at Adelphi University, based in New York. I build
              full-stack and AI-integrated products — and I founded{" "}
              <span className="text-white">Skairova</span>, an AI flight booking platform.
            </p>
            <p>
              My background spans IT systems support, AI/LLM integration, full-stack
              development, and mentorship. I ship things end-to-end — architecture to
              deployment — and I like work that crosses the line between systems thinking and
              product taste.
            </p>
          </div>
        </div>
      )}
    </WaypointPanel>
  );
}

/* ---------------- 2 — EXPERIENCE ---------------- */
const EXPERIENCE = [
  {
    role: "IT Support Specialist",
    org: "Clarion Hotel",
    location: "Ronkonkoma, NY",
    dates: "June 2026 — Present",
    bullets: [
      "Administers Choice Advantage PMS for a 290-room hotel.",
      "Resolves 20–30+ weekly PMS, reservation, and software issues.",
      "Trained 30+ employees; produces revenue-management reports.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Skairova",
    location: "New York",
    dates: "Jan 2025 — Present",
    bullets: [
      "Founded and built an AI-powered flight booking platform from scratch.",
      "Secured $25,000 in angel investment.",
    ],
  },
  {
    role: "Technologist",
    org: "Adelphi University",
    location: "Garden City, NY",
    dates: "May 2025 — May 2026",
    bullets: [
      "Supported 100+ faculty on Moodle, Panopto, Zoom, and AI learning tools.",
      "Resolved LMS, lecture capture, authentication, and virtual-learning issues.",
      "Developed Adele, Adelphi's AI chatbot; produced training materials.",
    ],
  },
  {
    role: "Academic Supervisor & CS Tutor",
    org: "Bridges to Adelphi",
    location: "Garden City, NY",
    dates: "Jan 2025 — May 2026",
    bullets: [
      "Mentored 30+ neurodiverse CS students; supervised 10 peer coaches.",
      "Built an automated report-management system that reduced admin workload.",
      "Managed 100+ weekly coaching reports.",
    ],
  },
];

export function WP2Experience({ total }: { total: number }) {
  return (
    <WaypointPanel index={2} total={total} side="left" tall>
      {() => (
        <div>
          <Label index={2} label="Experience" />
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-[1.05] mb-12">
            Cities along <em className="not-italic text-[#a78bfa]">the route</em>.
          </h2>
          <div className="relative pl-6 border-l border-white/10 space-y-10">
            {EXPERIENCE.map((e, i) => (
              <motion.div
                key={e.org}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative"
              >
                <span className="absolute -left-[29px] top-2 size-2.5 rounded-full bg-[#a78bfa] shadow-[0_0_12px_#a78bfa]" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl md:text-2xl text-white">
                    {e.role}{" "}
                    <span className="text-white/40">· {e.org}</span>
                  </h3>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#a78bfa]/80">
                    {e.dates}
                  </span>
                </div>
                <div className="mt-1 text-xs text-white/40">{e.location}</div>
                <ul className="mt-3 space-y-1.5 text-sm text-white/55 leading-relaxed">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="text-[#a78bfa]/50 mt-1">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </WaypointPanel>
  );
}

/* ---------------- 3 — SKAIROVA ---------------- */
export function WP3Skairova({ total }: { total: number }) {
  return (
    <WaypointPanel index={3} total={total} side="center" tall>
      {() => (
        <div className="space-y-12">
          <div className="text-center">
            <Label index={3} label="Featured · Touching down" />
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-[0.9] text-white">
              Book a flight by{" "}
              <em className="not-italic text-[#a78bfa]">talking</em>.
            </h2>
            <p className="mt-6 text-white/50 max-w-xl mx-auto">
              Skairova turns "cheapest red-eye to LA next Friday under $300" into a real
              itinerary you can book — built end-to-end as founder and sole engineer.
            </p>
          </div>

          {/* product mock */}
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl overflow-hidden shadow-[0_0_60px_-15px_#8b5cf6]/30">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
              <span className="size-2.5 rounded-full bg-red-500/50" />
              <span className="size-2.5 rounded-full bg-yellow-500/50" />
              <span className="size-2.5 rounded-full bg-green-500/50" />
              <span className="ml-4 text-[10px] font-mono text-white/40">skairova.com</span>
            </div>
            <div className="p-6 md:p-10">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                Ask Skairova
              </div>
              <div className="mt-3 text-xl md:text-2xl text-white/90 leading-snug">
                <span className="text-[#a78bfa]">›</span> Find me a one-way from JFK to Dhaka
                next month, window seat, under $900.
              </div>
              <div className="mt-6 space-y-2">
                {[
                  { air: "Qatar Airways", route: "JFK → DOH → DAC", price: "$842", time: "21h 30m" },
                  { air: "Turkish Airlines", route: "JFK → IST → DAC", price: "$868", time: "23h 10m" },
                  { air: "Emirates", route: "JFK → DXB → DAC", price: "$891", time: "22h 05m" },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="rounded-lg p-4 border border-white/10 bg-white/[0.02] flex items-center justify-between hover:border-[#a78bfa]/40 transition-colors"
                  >
                    <div>
                      <div className="text-white text-sm">{f.air}</div>
                      <div className="font-mono text-[11px] text-white/40 mt-1">
                        {f.route} · {f.time}
                      </div>
                    </div>
                    <div className="text-[#a78bfa] text-lg">{f.price}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { k: "Funding", v: "$25K angel" },
              { k: "APIs integrated", v: "5+ travel & payment" },
              { k: "Role", v: "Software Engineer" },
              { k: "Stack", v: "Next.js · Node · LLMs · Postgres" },
            ].map((s) => (
              <div key={s.k} className="border-l-2 border-[#a78bfa]/40 pl-4">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
                  {s.k}
                </div>
                <div className="mt-1 text-white text-sm">{s.v}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Magnetic
              as="a"
              href="https://skairova.com"
              target="_blank"
              rel="noreferrer"
              strength={0.4}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#a78bfa]/50 text-white hover:bg-[#a78bfa]/15 hover:border-[#a78bfa] transition-colors shadow-[0_0_40px_-8px_#8b5cf6]"
            >
              Visit Skairova <ExternalLink className="size-3.5" />
            </Magnetic>
          </div>

        </div>
      )}
    </WaypointPanel>
  );
}

/* ---------------- 4 — WAREHOUSE OS ---------------- */
const WAREHOUSE_METRICS = [
  { k: "SKUs tracked", v: "15,000+" },
  { k: "Retail stores supplied", v: "100+" },
  { k: "Order fill rate", v: "98.3%" },
  { k: "AI-recommended impact", v: "€796K identified" },
];

const WAREHOUSE_MODULES = [
  "Executive Command Center",
  "Warehouse Digital Twin",
  "Inventory Management",
  "Goods Receiving",
  "Expiry & Waste Prevention",
  "Distribution & Logistics",
  "Purchasing Command Center",
  "Store Ordering Portal",
  "Retail Partner Intelligence",
  "Analytics & BI",
  "AI Operations Assistant",
  "Workflow & Task Center",
];

export function WP4Warehouse({ total }: { total: number }) {
  return (
    <WaypointPanel index={4} total={total} side="center" tall>
      {() => (
        <div className="space-y-12">


          <div className="relative text-center">

            <Label index={4} label="Featured · Second descent" />
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-[0.9] text-white [text-shadow:_0_2px_24px_rgba(5,6,13,0.95)]">
              An operating system for{" "}
              <em className="not-italic text-[#a78bfa]">the warehouse</em>.
            </h2>
            <p className="mt-6 text-white max-w-2xl mx-auto [text-shadow:_0_2px_16px_rgba(5,6,13,0.95)]">
              Warehouse OS unifies inventory, purchasing, distribution, store ordering, and
              executive intelligence into one real-time platform — with an AI layer that
              ranks operational actions by business impact instead of dumping raw data.
            </p>
          </div>



          {/* problem / approach cards */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#0b0d1a]/80 backdrop-blur p-6 md:p-8">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-red-300">
                The problem
              </div>
              <p className="mt-3 text-white leading-relaxed">
                Warehouse and retail distribution run on fragmented, disconnected systems —
                inventory, purchasing, distribution, store ordering, and executive reporting
                all sit in silos. Stockouts, dead stock, and supplier issues get caught late,
                after they've already cost money.
              </p>
            </div>
            <div className="rounded-2xl border border-[#a78bfa]/25 bg-[#140f2a]/80 backdrop-blur p-6 md:p-8">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#a78bfa]">
                The approach
              </div>
              <p className="mt-3 text-white leading-relaxed">
                One unified command surface across the whole distribution business, with an
                AI layer that turns real-time signals into prioritized, confidence-scored
                recommendations — a decision-support system, not a reporting tool.
              </p>
            </div>
          </div>

          {/* product mock — command center dashboard frame */}
          <div className="relative rounded-2xl border border-white/10 bg-[#0b0d1a]/90 backdrop-blur-xl overflow-hidden shadow-[0_0_60px_-15px_#8b5cf6]/30">

            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
              <span className="size-2.5 rounded-full bg-red-500/50" />
              <span className="size-2.5 rounded-full bg-yellow-500/50" />
              <span className="size-2.5 rounded-full bg-green-500/50" />
              <span className="ml-4 text-[10px] font-mono text-white">
                warehouse-os · executive command center
              </span>
              <span className="ml-auto flex items-center gap-1.5 text-[10px] font-mono text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                LIVE
              </span>
            </div>
            <div className="p-6 md:p-8">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white">
                Real-time visibility into the health of the business
              </div>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { k: "Inventory value", v: "€18.7M", d: "15,482 active SKUs" },
                  { k: "Order fill rate", v: "98.3%", d: "96.7% on-time" },
                  { k: "Health score", v: "87/100", d: "weighted, all zones" },
                  { k: "Stockout risk · 7d", v: "19", d: "SKUs · AI forecast" },
                ].map((m, i) => (
                  <motion.div
                    key={m.k}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                    className="rounded-lg border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-white">
                      {m.k}
                    </div>
                    <div className="mt-1.5 text-white text-xl md:text-2xl">{m.v}</div>
                    <div className="mt-1 text-[10px] text-white">{m.d}</div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 rounded-lg border border-[#a78bfa]/25 bg-[#a78bfa]/[0.04] p-4">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#a78bfa]">
                  AI Operational Command Queue · 3 actions · €796K impact pending
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    {
                      a: "Raise Cadbury Dairy Milk PO within 48h",
                      s: "Avoids €184K in lost sales · 95% conf.",
                    },
                    {
                      a: "Liquidate 327 dead-stock SKUs (€612K tied capital)",
                      s: "Frees working capital · 89% conf.",
                    },
                    {
                      a: "Consolidate 5 Glanbia POs into single order",
                      s: "Unlocks 2.4% rebate, +€8.2K · 94% conf.",
                    },
                  ].map((r, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-md border border-white/5 bg-black/20 px-3 py-2 text-sm"
                    >
                      <span className="text-white">
                        <span className="text-[#a78bfa]">›</span> {r.a}
                      </span>
                       <span className="text-[11px] font-mono text-white">{r.s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* standout metrics */}
          <div className="grid md:grid-cols-4 gap-6 [text-shadow:_0_2px_16px_rgba(5,6,13,0.95)]">
            {WAREHOUSE_METRICS.map((s) => (
              <div key={s.k} className="border-l-2 border-[#a78bfa]/40 pl-4">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white">
                  {s.k}
                </div>
                <div className="mt-1 text-white text-lg">{s.v}</div>
              </div>
            ))}
          </div>

          {/* modules grid */}
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white mb-4 text-center [text-shadow:_0_2px_16px_rgba(5,6,13,0.95)]">
              One platform · twelve modules
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {WAREHOUSE_MODULES.map((m) => (
                <span
                  key={m}
                  className="text-[11px] px-3 py-1.5 rounded-full border border-white/10 bg-[#0b0d1a]/70 text-white hover:border-[#a78bfa]/40 transition-colors"
                >
                  <Warehouse className="inline size-3 mr-1.5 text-[#a78bfa]" />
                  {m}
                </span>
              ))}
            </div>
          </div>


          <div className="text-center">
            <Magnetic
              as="a"
              href="https://warehouse-operating-system-prototyp.vercel.app/"
              target="_blank"
              rel="noreferrer"
              strength={0.4}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#a78bfa]/50 text-white hover:bg-[#a78bfa]/15 hover:border-[#a78bfa] transition-colors shadow-[0_0_40px_-8px_#8b5cf6]"
            >
              View Live Prototype <ExternalLink className="size-3.5" />
            </Magnetic>
          </div>
        </div>
      )}
    </WaypointPanel>
  );
}

/* ---------------- 5 — SKILLS ---------------- */
const SKILLS = [
  { title: "IT Support & Systems", items: ["ServiceNow", "Jira", "M365", "Active Directory", "Intune", "RDP", "PMS Admin"] },
  { title: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"] },
  { title: "Frameworks & Web", items: ["React", "Next.js", "Node.js", "Express", "REST APIs"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker", "Git", "CI/CD"] },
  { title: "AI / LLM", items: ["Gemini", "OpenAI API"] },
];

export function WP5Skills({ total }: { total: number }) {
  return (
    <WaypointPanel index={5} total={total} side="right" tall>
      {() => (
        <div>
          <Label index={5} label="Toolkit" />
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white leading-[1.05] mb-12">
            The stack <em className="not-italic text-[#a78bfa]">I reach for</em>.
          </h2>
          <div className="grid sm:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
            {SKILLS.map((g, i) => (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="bg-[#05060d]/80 backdrop-blur p-6 group hover:bg-[#0b1024]/80 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-white text-sm">{g.title}</h3>
                  <span className="text-[10px] font-mono text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-white/70 group-hover:border-[#a78bfa]/30 transition-colors"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </WaypointPanel>
  );
}

/* ---------------- 6 — EDUCATION ---------------- */
export function WP6Education({ total }: { total: number }) {
  return (
    <WaypointPanel index={6} total={total} side="left">
      {() => (
        <div>
          <Label index={6} label="Education" />
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur p-8 md:p-12">
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
              Bachelor of Science
            </div>
            <h2 className="mt-3 text-3xl md:text-5xl font-light tracking-tight text-white">
              Adelphi University
            </h2>
            <div className="mt-2 text-white/60">
              Computer Science · Software Engineering · Garden City, NY
            </div>
            <div className="mt-6 text-[10px] font-mono uppercase tracking-[0.2em] text-[#a78bfa]">
              Aug 2022 — May 2026
            </div>
          </div>
        </div>
      )}
    </WaypointPanel>
  );
}


/* ---------------- 7 — CONTACT / LANDING ---------------- */
const CONTACTS = [
  { icon: Mail, label: "mahisyed077@gmail.com", href: "mailto:mahisyed077@gmail.com" },
  { icon: Linkedin, label: "linkedin.com/in/syedmahee", href: "https://linkedin.com/in/syedmahee" },
  { icon: Github, label: "github.com/syedfazlulhaquemahee", href: "https://github.com/syedfazlulhaquemahee?tab=repositories" },
  { icon: Globe, label: "skairova.com", href: "https://skairova.com" },
];

export function WP7Contact({ total }: { total: number }) {
  return (
    <WaypointPanel index={7} total={total} side="center">

      {() => (
        <div className="text-center">
          <Label index={6} label="Landing" />
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter leading-[0.9] text-white">
            Let's build{" "}
            <em className="not-italic text-[#a78bfa]">something</em>.
          </h2>
          <p className="mt-6 text-white/50 max-w-md mx-auto">
            Open to roles, collaborations, and the occasional weird side project.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
            {CONTACTS.map(({ icon: Icon, label, href }) => (
              <Magnetic
                key={label}
                as="a"
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                strength={0.25}
                className="group flex items-center gap-3 px-4 py-3 rounded-lg border border-white/10 bg-white/[0.02] hover:border-[#a78bfa]/40 hover:bg-[#a78bfa]/5 transition-colors text-left"
              >
                <Icon className="size-4 text-[#a78bfa]" />
                <span className="text-sm text-white/80 group-hover:text-white truncate">
                  {label}
                </span>
              </Magnetic>
            ))}
            <LockedPhoneButton variant="dark" className="px-4 py-3 rounded-lg border border-white/10 bg-white/[0.02] hover:border-[#a78bfa]/40 hover:bg-[#a78bfa]/5 transition-colors w-full text-left" />
          </div>


          <div className="mt-16 text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">
            End of journey · scroll up to fly again
          </div>
        </div>
      )}
    </WaypointPanel>
  );
}
