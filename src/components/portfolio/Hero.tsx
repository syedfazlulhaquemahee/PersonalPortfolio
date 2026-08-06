import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";

const roles = ["Software Engineer", "Software Engineer, Skairova", "Full-Stack Developer"];

export function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % roles.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-end pb-20 lg:pb-28 px-6 lg:px-10">
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-background/0 via-background/0 to-background/60" />
      <div className="relative mx-auto max-w-7xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center gap-3 text-mono text-muted-foreground mb-8"
        >
          <span className="inline-block size-1.5 rounded-full bg-primary animate-pulse" />
          Available for new work
          <span className="mx-3 h-px w-8 bg-hairline" />
          <MapPin className="size-3" /> Ronkonkoma, NY
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="text-display text-[18vw] md:text-[14vw] lg:text-[11rem] tracking-tighter leading-[0.85]"
        >
          Syed <em className="not-italic bg-clip-text text-transparent bg-gradient-to-br from-primary via-primary to-blue-400">Mahee</em>
        </motion.h1>

        <div className="mt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-baseline gap-3 text-2xl md:text-3xl text-foreground/80"
          >
            <span className="text-muted-foreground">{"//"}</span>
            <span className="relative overflow-hidden inline-block h-[1.3em] min-w-[18ch]">
              {roles.map((r, i) => (
                <motion.span
                  key={r}
                  initial={false}
                  animate={{
                    y: i === idx ? "0%" : i < idx ? "-110%" : "110%",
                    opacity: i === idx ? 1 : 0,
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0 whitespace-nowrap text-foreground"
                >
                  {r}
                </motion.span>
              ))}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="max-w-md text-base text-muted-foreground leading-relaxed"
          >
            A builder of full-stack products and AI-powered tools. Currently founder of an AI flight
            booking platform — turning conversational search into real itineraries.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute -bottom-4 right-0 lg:right-0 flex flex-col items-center gap-2 text-mono text-muted-foreground"
        >
          <span className="rotate-90 origin-center mb-6 hidden lg:block">scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="size-4" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
