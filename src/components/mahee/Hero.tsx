import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { useEffect, useState } from "react";
import { HeroCube } from "./HeroCube";

const ROLES = ["Software Engineer", "Founder", "AI Builder", "Product Engineer"];
const LINES = [
  "Designing better experiences.",
  "Building intelligent systems.",
  "Turning ideas into products.",
  "Obsessed with great software.",
];

function useTypewriter(strings: string[], speed = 55, hold = 1600) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [phase, setPhase] = useState<"type" | "hold" | "erase">("type");
  useEffect(() => {
    const cur = strings[i % strings.length];
    let t: number;
    if (phase === "type") {
      if (txt.length < cur.length) t = window.setTimeout(() => setTxt(cur.slice(0, txt.length + 1)), speed);
      else t = window.setTimeout(() => setPhase("hold"), hold);
    } else if (phase === "hold") {
      t = window.setTimeout(() => setPhase("erase"), hold);
    } else {
      if (txt.length > 0) t = window.setTimeout(() => setTxt(cur.slice(0, txt.length - 1)), speed / 2);
      else { setI((n) => n + 1); setPhase("type"); return; }
    }
    return () => clearTimeout(t);
  }, [txt, phase, i, strings, speed, hold]);
  return txt;
}

export function Hero() {
  const line = useTypewriter(LINES);
  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center pt-28 md:pt-24 pb-16">
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 grid gap-12 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-mono text-mist"
          >
            ◈ Portfolio · v3.0 · Ronkonkoma, NY
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-display mt-6 text-[52px] sm:text-[72px] md:text-[96px] lg:text-[110px]"
          >
            Building products{" "}
            <span className="text-gradient italic">people love.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-2"
          >
            <span className="text-display text-2xl md:text-3xl">Syed Mahee</span>
            <span className="text-mist text-mono">·</span>
            {ROLES.map((r, i) => (
              <span key={r} className="text-mist text-sm md:text-base">
                {r}{i < ROLES.length - 1 && <span className="text-white/20 mx-2">/</span>}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-6 text-lg md:text-xl text-white/80 min-h-[1.75em]"
          >
            {line}<span className="caret-pulse ml-0.5">▍</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.5 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}
              data-cursor="OPEN"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white"
              style={{ background: "linear-gradient(120deg,#5b8cff,#8a63ff)", boxShadow: "0 20px 60px -20px rgba(91,140,255,0.6)" }}
            >
              Explore my work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="/Syed_Mahee_Resume.pdf"
              download
              data-cursor="DOWNLOAD"
              className="group glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              <FileDown className="size-4" />
              View résumé
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5 z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroCube />
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-mono text-mist"
      >
        <span className="inline-flex items-center gap-2">
          Scroll
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="inline-block">↓</motion.span>
        </span>
      </motion.div>
    </section>
  );
}
