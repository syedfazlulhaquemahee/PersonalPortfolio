import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader() {
  const [show, setShow] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("mahee_seen") === "1") { setShow(false); return; }
    const started = Date.now();
    const duration = 1800;
    let raf = 0;
    const tick = () => {
      const p = Math.min(1, (Date.now() - started) / duration);
      setPct(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("mahee_seen", "1");
        setTimeout(() => setShow(false), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[400] flex items-center justify-center"
          style={{ background: "#050505" }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="flex flex-col items-center gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="text-display text-6xl md:text-8xl text-gradient">SM</div>
              {/* orbiting dots */}
              {Array.from({ length: 8 }).map((_, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  className="absolute left-1/2 top-1/2 size-1 rounded-full bg-white/70"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6 + i * 0.4, repeat: Infinity, ease: "linear" }}
                  style={{
                    transformOrigin: `${40 + i * 6}px 0px`,
                    filter: "blur(0.3px)",
                  }}
                />
              ))}
            </motion.div>

            <div className="w-56 h-px bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{
                  width: `${pct * 100}%`,
                  background: "linear-gradient(90deg,#5b8cff,#8a63ff)",
                }}
              />
            </div>
            <div className="text-mono text-mist">Loading experience · {Math.round(pct * 100)}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
