import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = [
  { t: "MAHEE.OS v1.0.0 — cold boot", d: 380 },
  { t: "» mounting /identity ......................... [ ok ]", d: 260 },
  { t: "» loading /projects/skairova ................. [ ok ]", d: 260 },
  { t: "» loading /projects/warehouse-os ............. [ ok ]", d: 260 },
  { t: "» init neural.link ........................... [ ok ]", d: 260 },
  { t: "» warming ai.assistant ....................... [ ok ]", d: 260 },
  { t: "» calibrating hud ............................ [ ok ]", d: 200 },
  { t: "» handshake complete. welcome, operator.", d: 500 },
];

export function BootSequence({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (i >= LINES.length) {
      const t = setTimeout(() => setDone(true), 400);
      const t2 = setTimeout(onDone, 900);
      return () => {
        clearTimeout(t);
        clearTimeout(t2);
      };
    }
    const to = setTimeout(() => setI((v) => v + 1), LINES[i].d);
    return () => clearTimeout(to);
  }, [i, onDone]);

  const skip = () => onDone();

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="boot"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[200] bg-background flex items-center justify-center px-6"
          onClick={skip}
        >
          {/* HUD frame */}
          <div className="pointer-events-none absolute inset-4 md:inset-8 border border-neon/30 rounded-lg" />
          <div className="pointer-events-none absolute inset-4 md:inset-8">
            {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map(
              (pos) => (
                <span
                  key={pos}
                  className={`absolute ${pos} size-3 border-neon`}
                  style={{
                    borderTopWidth: pos.includes("top") ? 2 : 0,
                    borderBottomWidth: pos.includes("bottom") ? 2 : 0,
                    borderLeftWidth: pos.includes("left") ? 2 : 0,
                    borderRightWidth: pos.includes("right") ? 2 : 0,
                    borderColor: "var(--neon)",
                  }}
                />
              ),
            )}
          </div>

          <div className="w-full max-w-2xl font-mono text-sm md:text-base leading-relaxed">
            <div className="text-mono text-neon mb-6 flex items-center justify-between">
              <span>MAHEE.OS // boot</span>
              <span className="opacity-60">tap to skip</span>
            </div>
            {LINES.slice(0, i).map((l, idx) => (
              <div
                key={idx}
                className={
                  idx === LINES.length - 1
                    ? "neon-text mt-2"
                    : "text-foreground/85"
                }
              >
                {l.t}
              </div>
            ))}
            {i < LINES.length && (
              <div className="flex items-center gap-1 text-foreground/60">
                <span>_</span>
                <span className="inline-block w-2 h-4 bg-neon boot-cursor" />
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
