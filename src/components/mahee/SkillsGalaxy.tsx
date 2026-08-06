import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const SKILLS = [
  { name: "React", years: 6, projects: 30, color: "#5b8cff" },
  { name: "TypeScript", years: 5, projects: 25, color: "#8a63ff" },
  { name: "Next.js", years: 4, projects: 15, color: "#a3b3ff" },
  { name: "Python", years: 6, projects: 20, color: "#43d17a" },
  { name: "Node.js", years: 5, projects: 22, color: "#5be3a3" },
  { name: "Flask", years: 3, projects: 8, color: "#7cd6a8" },
  { name: "Java", years: 4, projects: 10, color: "#ffb74c" },
  { name: "Docker", years: 3, projects: 12, color: "#5bafff" },
  { name: "Supabase", years: 2, projects: 10, color: "#3ecf8e" },
  { name: "PostgreSQL", years: 4, projects: 18, color: "#7ba0ff" },
  { name: "OpenAI", years: 2, projects: 8, color: "#c084fc" },
  { name: "Git", years: 6, projects: 40, color: "#ff7a6b" },
];

export function SkillsGalaxy() {
  const wrap = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [dims, setDims] = useState({ w: 600, h: 500 });

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setDims({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el); return () => ro.disconnect();
  }, []);

  // deterministic layout on a soft orbit
  const positions = SKILLS.map((_, i) => {
    const ring = i < 5 ? 0 : i < 9 ? 1 : 2;
    const perRing = ring === 0 ? 5 : ring === 1 ? 4 : 3;
    const idxInRing = ring === 0 ? i : ring === 1 ? i - 5 : i - 9;
    const angle = (idxInRing / perRing) * Math.PI * 2 + ring * 0.4;
    const radius = 90 + ring * 90;
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * 0.7 };
  });

  return (
    <section id="skills" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <p className="text-mono text-mist">◈ Skills galaxy</p>
        <h2 className="text-display mt-4 text-4xl md:text-6xl">A working toolbox.</h2>
        <p className="mt-4 text-mist max-w-xl">Hover to expand · click to inspect. Every sphere is a technology I ship in production.</p>

        <div ref={wrap} className="relative mt-14 h-[520px] md:h-[560px] glass rounded-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-40"
            style={{ background: "radial-gradient(circle at 50% 50%, rgba(91,140,255,0.25), transparent 60%)" }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative" style={{ width: 0, height: 0 }}>
              {SKILLS.map((s, i) => {
                const p = positions[i];
                const active = sel === i;
                return (
                  <motion.button
                    key={s.name}
                    onClick={() => setSel(active ? null : i)}
                    data-cursor="OPEN"
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    animate={{
                      x: p.x + Math.sin(i) * 4,
                      y: p.y + Math.cos(i) * 4,
                    }}
                    whileHover={{ scale: 1.2 }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-xs font-medium text-white"
                    style={{
                      width: 60 + s.years * 6,
                      height: 60 + s.years * 6,
                      background: `radial-gradient(circle at 30% 30%, ${s.color}dd, ${s.color}55 60%, transparent 70%)`,
                      boxShadow: `0 0 30px ${s.color}55, inset 0 0 20px ${s.color}44`,
                      border: `1px solid ${s.color}66`,
                    }}
                  >
                    {s.name}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {sel !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-4 left-4 right-4 md:left-8 md:right-8 glass-strong rounded-2xl p-5 flex items-center justify-between gap-6"
            >
              <div>
                <div className="text-display text-2xl">{SKILLS[sel].name}</div>
                <div className="text-mono text-mist mt-1">{SKILLS[sel].years} yrs · {SKILLS[sel].projects}+ projects shipped</div>
              </div>
              <div className="h-2 flex-1 rounded-full bg-white/10 max-w-xs overflow-hidden">
                <div className="h-2 rounded-full"
                  style={{ width: `${Math.min(100, SKILLS[sel].years * 15 + 40)}%`, background: `linear-gradient(90deg, ${SKILLS[sel].color}, #8a63ff)` }} />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
