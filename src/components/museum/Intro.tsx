import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Intro({ onEnter }: { onEnter: () => void }) {
  const [visible, setVisible] = useState(true);
  const [entering, setEntering] = useState(false);

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  const enter = () => {
    if (entering) return;
    setEntering(true);
    setTimeout(() => {
      setVisible(false);
      onEnter();
    }, 900);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f7f7f5]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
        >
          <motion.div
            initial={{ scale: 1, filter: "blur(0px)" }}
            animate={
              entering
                ? { scale: 1.08, filter: "blur(6px)", opacity: 0 }
                : { scale: 1, filter: "blur(0px)", opacity: 1 }
            }
            transition={{ duration: 0.9, ease: [0.7, 0, 0.3, 1] }}
            className="text-center px-6 max-w-3xl"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="text-mono text-slate mb-14"
            >
              <span className="inline-block w-8 h-px bg-ink/40 mr-3 align-middle" />
              A portfolio in seven halls
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
              className="text-display text-ink text-[clamp(2rem,5.5vw,4.75rem)] leading-[1.05]"
            >
              Every builder leaves behind{" "}
              <em className="italic font-normal text-accent-blue">architecture.</em>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.1 }}
              className="mt-16 flex flex-col items-center gap-4"
            >
              <button
                data-magnetic
                onClick={enter}
                className="group relative inline-flex items-center gap-4 pill text-ink hover:border-ink/40 transition-colors"
              >
                <span className="size-1.5 rounded-full bg-accent-blue" />
                <span className="text-sm font-medium tracking-wide">Enter museum</span>
                <span className="text-mono text-slate">↵</span>
              </button>
              <p className="text-mono text-slate/70">
                By Syed Mahee · Est. 2026
              </p>
            </motion.div>
          </motion.div>

          {/* silent breathing dot */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 size-1 rounded-full bg-ink/40"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
