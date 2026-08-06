import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionLabel } from "./shared";

type Role = {
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
};

const roles: Role[] = [
  {
    company: "Clarion Hotel",
    role: "IT Support Specialist",
    period: "Jun 2026 — Present",
    location: "Ronkonkoma, NY",
    bullets: [
      "Administer the Choice Advantage PMS for a 290-room property.",
      "Resolve 20–30+ weekly system issues across front-desk, housekeeping, and revenue ops.",
      "Trained 30+ staff on PMS workflows and policies.",
      "Build operational and revenue reports (occupancy, ADR, room inventory).",
    ],
  },
  {
    company: "Skairova",
    role: "Software Engineer",
    period: "Jan 2025 — Present",
    location: "New York",
    bullets: [
      "Built a full-stack AI-powered flight booking platform from scratch.",
      "Designed a natural-language search engine that converts conversational requests into structured flight queries.",
      "Integrated 5+ travel and payment APIs for real-time pricing, booking, and traveler validation.",
      "Own full SDLC: architecture, backend, frontend, CI/CD, deployment.",
      "Secured $25,000 in angel investment; own product roadmap and go-to-market.",
    ],
  },
  {
    company: "Adelphi University",
    role: "Technologist",
    period: "May 2025 — May 2026",
    location: "Garden City, NY",
    bullets: [
      "Supported 100+ faculty across Moodle, Panopto, Zoom, and AI learning tools.",
      "Resolved LMS / auth / virtual-learning issues end-to-end.",
      "Developed Adele — Adelphi's AI chatbot for faculty and student support.",
      "Produced technical documentation and training materials for internal teams.",
    ],
  },
  {
    company: "Bridges to Adelphi",
    role: "Academic Supervisor & CS Tutor",
    period: "Jan 2025 — May 2026",
    location: "Garden City, NY",
    bullets: [
      "Mentored 30+ neurodiverse Computer Science students.",
      "Supervised 10 peer coaches across weekly sessions.",
      "Built an automated report-management system that monitored submissions and cut admin overhead.",
    ],
  },
];

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="relative py-32 lg:py-44 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="02" label="Experience" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-12 text-display text-5xl md:text-7xl lg:text-8xl"
        >
          Where I've shipped.
        </motion.h2>

        <div className="mt-16 lg:mt-24 relative">
          {/* timeline rail */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-hairline hidden md:block" />

          <ul className="space-y-px">
            {roles.map((r, i) => {
              const isOpen = open === i;
              return (
                <motion.li
                  key={r.company}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: i * 0.08 }}
                  className="relative border-t border-hairline last:border-b group"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full text-left py-8 md:py-10 md:pl-12 grid md:grid-cols-12 gap-4 md:gap-8 items-baseline transition-colors hover:bg-surface/40"
                  >
                    {/* dot */}
                    <span
                      className={`hidden md:block absolute left-0 top-12 -translate-x-1/2 size-2.5 rounded-full transition-all ${
                        isOpen ? "bg-primary glow scale-150" : "bg-hairline"
                      }`}
                    />
                    <div className="md:col-span-3 text-mono text-muted-foreground">
                      {r.period}
                    </div>
                    <div className="md:col-span-6">
                      <div className="text-2xl md:text-3xl text-display text-foreground">
                        {r.role}
                      </div>
                      <div className="mt-1 text-sm text-muted-foreground">{r.company}</div>
                      {r.location && (
                        <div className="mt-0.5 text-xs text-muted-foreground/70">{r.location}</div>
                      )}
                    </div>
                    <div className="md:col-span-3 flex md:justify-end">
                      <span
                        className={`inline-flex items-center justify-center size-9 rounded-full border border-hairline transition-all ${
                          isOpen
                            ? "bg-primary text-primary-foreground border-primary rotate-45"
                            : "text-muted-foreground"
                        }`}
                      >
                        <Plus className="size-4" />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-10 md:pl-12 md:pr-10 grid md:grid-cols-12 gap-8">
                          <div className="md:col-start-4 md:col-span-8">
                            <ul className="space-y-3">
                              {r.bullets.map((b, bi) => (
                                <motion.li
                                  key={bi}
                                  initial={{ opacity: 0, x: -12 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.08 + bi * 0.05 }}
                                  className="flex gap-3 text-foreground/80 leading-relaxed"
                                >
                                  <span className="text-primary mt-2 size-1 rounded-full bg-primary shrink-0" />
                                  <span>{b}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
