import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const VIALS = [
  { k: "React", years: 5, uses: ["Skairova", "Warehouse OS", "Adele"] },
  { k: "TypeScript", years: 4, uses: ["Skairova", "Warehouse OS"] },
  { k: "Next.js", years: 4, uses: ["Skairova"] },
  { k: "Node.js", years: 5, uses: ["Skairova", "Adele"] },
  { k: "Python", years: 6, uses: ["Adele", "ML research"] },
  { k: "LLMs / RAG", years: 3, uses: ["Adele", "Skairova"] },
  { k: "Postgres", years: 5, uses: ["Skairova", "Adele"] },
  { k: "Supabase", years: 3, uses: ["Warehouse OS", "Adele"] },
  { k: "AWS", years: 4, uses: ["Skairova"] },
  { k: "Docker", years: 4, uses: ["Skairova", "Adele"] },
  { k: "Java", years: 5, uses: ["University · systems"] },
  { k: "REST / APIs", years: 5, uses: ["Everywhere"] },
];

export function Laboratory() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="laboratory"
      className="relative py-32 md:py-48"
      aria-label="Laboratory"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="text-mono text-slate hall-eyebrow">Hall 04 · Laboratory</p>
        <h2 className="text-display mt-8 text-4xl md:text-6xl lg:text-7xl max-w-4xl">
          Each vial is a tool I know cold. Hover to see what came out of it.
        </h2>

        <div className="mt-20 grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
          {VIALS.map((v, i) => (
            <Vial
              key={v.k}
              v={v}
              i={i}
              active={active === i}
              onEnter={() => setActive(i)}
              onLeave={() => setActive((cur) => (cur === i ? null : cur))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Vial({
  v,
  i,
  active,
  onEnter,
  onLeave,
}: {
  v: (typeof VIALS)[number];
  i: number;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <motion.button
      data-magnetic
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: i * 0.04, duration: 0.6 }}
      className="group relative aspect-[2/3] rounded-b-[3rem] rounded-t-2xl border border-hairline bg-white overflow-hidden text-left"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(245,247,250,0.9) 100%)",
        boxShadow:
          "inset 4px 0 12px rgba(255,255,255,0.9), inset -6px 0 12px rgba(0,0,0,0.05), 0 10px 30px rgba(0,0,0,0.05)",
      }}
      aria-label={`${v.k}, ${v.years} years experience`}
    >
      {/* liquid */}
      <motion.div
        className="absolute inset-x-1 bottom-1 rounded-b-[2.8rem] rounded-t-md"
        initial={{ height: "40%" }}
        animate={{ height: active ? "72%" : "40%" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background:
            "linear-gradient(180deg, rgba(45,107,255,0.20) 0%, rgba(45,107,255,0.45) 100%)",
        }}
      >
        <motion.div
          className="absolute inset-x-0 top-0 h-2 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 100%, rgba(255,255,255,0.7), transparent 60%)",
          }}
        />
      </motion.div>

      {/* particles */}
      <AnimatePresence>
        {active &&
          Array.from({ length: 10 }).map((_, k) => (
            <motion.span
              key={k}
              className="absolute size-1 rounded-full bg-accent-blue"
              initial={{
                opacity: 0,
                x: `${20 + Math.random() * 60}%`,
                y: "80%",
              }}
              animate={{
                opacity: [0, 1, 0],
                y: `${-20 - Math.random() * 40}%`,
                x: `${20 + Math.random() * 60}%`,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: k * 0.15,
                ease: "easeOut",
              }}
            />
          ))}
      </AnimatePresence>

      {/* cork */}
      <div className="absolute inset-x-4 top-0 h-3 bg-ink/70 rounded-b-md" />
      <div className="absolute inset-x-6 top-3 h-2 bg-ink/40 rounded-b-md" />

      {/* label */}
      <div className="relative pt-8 px-3 z-10">
        <div className="text-display text-base md:text-lg text-ink leading-tight">
          {v.k}
        </div>
        <div className="text-mono text-slate mt-1">{v.years} yrs</div>
      </div>

      {/* pop-out uses */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full glass-card rounded-xl px-3 py-2 whitespace-nowrap text-xs text-ink shadow-lg"
          >
            {v.uses.join(" · ")}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
