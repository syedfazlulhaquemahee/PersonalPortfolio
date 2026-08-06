import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Briefcase, FolderKanban, Cpu, Radio } from "lucide-react";

const SUBTITLES = [
  "Building products that feel magical.",
  "Building AI.",
  "Building the future.",
  "Shipping end-to-end.",
];

const ROLES = ["SOFTWARE ENGINEER", "AI BUILDER", "SOFTWARE ENGINEER — SKAIROVA", "PROBLEM SOLVER"];

const MODULES = [
  { id: "about", label: "About", Icon: User },
  { id: "work", label: "Projects", Icon: FolderKanban },
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Cpu },
  { id: "contact", label: "Contact", Icon: Radio },
];

function TypingLine() {
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = SUBTITLES[line];
    if (!deleting && chars < full.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 55);
      return () => clearTimeout(t);
    }
    if (!deleting && chars === full.length) {
      const t = setTimeout(() => setDeleting(true), 1600);
      return () => clearTimeout(t);
    }
    if (deleting && chars > 0) {
      const t = setTimeout(() => setChars((c) => c - 1), 28);
      return () => clearTimeout(t);
    }
    if (deleting && chars === 0) {
      setDeleting(false);
      setLine((l) => (l + 1) % SUBTITLES.length);
    }
  }, [chars, deleting, line]);

  return (
    <div className="text-mono text-neon text-xs md:text-sm min-h-[1.5em]">
      &gt; {SUBTITLES[line].slice(0, chars)}
      <span className="inline-block w-2 h-3 md:h-4 bg-neon ml-0.5 boot-cursor align-middle" />
    </div>
  );
}

export function OrbitalHero({ onModule }: { onModule: (id: string) => void }) {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center px-4"
    >
      {/* ambient gradient blobs */}
      <div className="pointer-events-none absolute -top-40 -left-40 size-[600px] rounded-full bg-neon/10 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 size-[600px] rounded-full bg-indigo-500/10 blur-[140px]" />

      {/* Concentric HUD rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[280, 420, 560, 720].map((size, i) => (
          <motion.div
            key={size}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.35 - i * 0.06, scale: 1 }}
            transition={{ delay: 0.1 * i, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute rounded-full border border-neon/20"
            style={{ width: size, height: size, maxWidth: "90vw", maxHeight: "90vw" }}
          />
        ))}
        {/* rotating tick ring */}
        <motion.div
          className="absolute rounded-full border border-dashed border-neon/25"
          style={{ width: 640, height: 640, maxWidth: "88vw", maxHeight: "88vw" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, ease: "linear", repeat: Infinity }}
        />
      </div>

      {/* Center holographic avatar */}
      <div className="relative flex flex-col items-center justify-center text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative size-40 md:size-56 rounded-full flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon/30 via-transparent to-indigo-500/30" />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 50% 40%, oklch(0.86 0.16 200 / 0.35), transparent 60%)",
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-full border border-neon/50"
              animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <span
              className="relative text-display text-6xl md:text-8xl neon-text select-none"
              style={{ letterSpacing: "-0.06em" }}
            >
              SM
            </span>
            {/* scanline overlay */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, oklch(1 0 0 / 0.05) 0 1px, transparent 1px 3px)",
              }}
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-display mt-8 text-5xl md:text-7xl neon-text"
        >
          SYED MAHEE
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-mono text-foreground/70"
        >
          {ROLES.map((r, i) => (
            <span key={r} className="inline-flex items-center gap-3">
              {i > 0 && <span className="text-neon/60">·</span>}
              <span>{r}</span>
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6"
        >
          <TypingLine />
        </motion.div>
      </div>

      {/* Orbital nav modules */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {MODULES.map((m, i) => {
          const angle = (i / MODULES.length) * Math.PI * 2 - Math.PI / 2;
          const radius = "min(38vw, 320px)";
          const x = `calc(${Math.cos(angle)} * ${radius})`;
          const y = `calc(${Math.sin(angle)} * ${radius})`;
          const { Icon } = m;
          return (
            <motion.button
              key={m.id}
              onClick={() => onModule(m.id)}
              data-cursor="ENTER"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.08, type: "spring", stiffness: 220, damping: 18 }}
              className="pointer-events-auto absolute group"
              style={{ transform: `translate(${x}, ${y})` }}
              aria-label={`Enter ${m.label}`}
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.08 }}
                transition={{ rotate: { duration: 1.4, ease: "linear" }, scale: { duration: 0.25 } }}
                className="glass size-16 md:size-20 rounded-2xl flex items-center justify-center border border-neon/30 group-hover:border-neon group-hover:neon-ring transition-colors"
              >
                <Icon className="size-5 md:size-6 text-neon" />
              </motion.div>
              <div className="mt-2 text-mono text-[10px] text-center text-foreground/70 group-hover:text-neon transition-colors">
                {m.label}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-mono text-[10px] text-foreground/50 flex items-center gap-2"
      >
        <span className="inline-block w-8 h-px bg-foreground/40" />
        SCROLL TO EXPLORE
        <span className="inline-block w-8 h-px bg-foreground/40" />
      </motion.div>
    </section>
  );
}
