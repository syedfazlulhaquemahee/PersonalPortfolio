import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const EXP = [
  {
    company: "Skairova", role: "Software Engineer", period: "2024 — Present", loc: "Remote",
    stack: ["Next.js", "Node", "LLMs", "Postgres", "Payments"],
    resp: [
      "Founded and built AI-native flight booking end-to-end.",
      "Raised $25K angel, established core product-market signals.",
      "Owns architecture, distribution, and hiring.",
    ],
    metric: "$25K raised · 12K+ users",
  },
  {
    company: "Adelphi University", role: "Software Engineer (AI)", period: "2024 — 2025", loc: "Garden City, NY",
    stack: ["Python", "RAG", "OpenAI", "Postgres"],
    resp: [
      "Built Adele — an RAG assistant used across the university.",
      "Integrated with SIS, courseware, and academic knowledge base.",
      "Shipped internal tooling used by faculty and students.",
    ],
    metric: "Deployed campus-wide",
  },
  {
    company: "Freelance & Consulting", role: "Full-stack Engineer", period: "2022 — 2024", loc: "Remote",
    stack: ["React", "TypeScript", "Node", "Supabase"],
    resp: [
      "Shipped 15+ production products across e-commerce, ops, and SaaS.",
      "Owned discovery → design → build → launch for solo clients.",
    ],
    metric: "15+ products shipped",
  },
];

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="experience" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <p className="text-mono text-mist">◈ Journey</p>
        <h2 className="text-display mt-4 text-4xl md:text-6xl">Where I've built.</h2>

        <div className="mt-14 space-y-4">
          {EXP.map((e, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={e.company}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`glass rounded-3xl overflow-hidden ${isOpen ? "glow-ring" : ""}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 p-6 md:p-8 text-left"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-mono text-mist">{e.period} · {e.loc}</div>
                    <div className="mt-2 text-display text-2xl md:text-3xl">{e.company}</div>
                    <div className="text-mist">{e.role}</div>
                  </div>
                  <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 glass rounded-full p-2">
                    <ChevronDown className="size-4" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      layout
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 md:px-8 pb-8 grid gap-6 md:grid-cols-3">
                        <div className="md:col-span-2">
                          <ul className="space-y-2 text-white/85">
                            {e.resp.map((r) => (
                              <li key={r} className="flex gap-2"><span className="text-gradient">◆</span>{r}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="glass rounded-2xl p-4">
                            <div className="text-mono text-mist">Impact</div>
                            <div className="mt-1 text-display text-xl text-gradient">{e.metric}</div>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {e.stack.map((s) => (
                              <span key={s} className="text-mono text-mist px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03]">{s}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
