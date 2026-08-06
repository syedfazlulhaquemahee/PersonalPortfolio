import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HALLS = [
  { id: "atrium", label: "Atrium", n: "00" },
  { id: "about", label: "Gallery", n: "01" },
  { id: "projects", label: "Projects", n: "02" },
  { id: "skairova", label: "Skairova", n: "03" },
  { id: "laboratory", label: "Laboratory", n: "04" },
  { id: "journey", label: "Journey", n: "05" },
  { id: "library", label: "Library", n: "06" },
  { id: "concourse", label: "Contact", n: "07" },
];

export function Compass() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("atrium");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    HALLS.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  const current = HALLS.find((h) => h.id === active) ?? HALLS[0];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card kinetic-shadow rounded-3xl p-2 w-64"
            aria-label="Museum halls"
          >
            <div className="px-4 py-3 text-mono text-slate border-b border-hairline">
              Halls
            </div>
            <ul className="p-2 space-y-0.5">
              {HALLS.map((h) => {
                const isActive = h.id === active;
                return (
                  <li key={h.id}>
                    <button
                      data-magnetic
                      onClick={() => go(h.id)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                        isActive
                          ? "bg-ink text-white"
                          : "hover:bg-ink/5 text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`text-mono ${isActive ? "text-white/70" : "text-slate"}`}
                        >
                          {h.n}
                        </span>
                        <span className="text-sm font-medium">{h.label}</span>
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="compass-dot"
                          className="size-1.5 rounded-full bg-white"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>

      <button
        data-magnetic
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close compass" : "Open compass"}
        aria-expanded={open}
        className="glass-card kinetic-shadow flex items-center gap-3 rounded-full pl-2 pr-4 py-2 hover:border-ink/30 transition-colors"
      >
        <span className="relative flex items-center justify-center size-10 rounded-full bg-ink text-white overflow-hidden">
          <motion.svg
            viewBox="0 0 24 24"
            className="size-5"
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M12 4 L14 12 L12 20 L10 12 Z" fill="currentColor" />
          </motion.svg>
        </span>
        <span className="flex flex-col items-start text-left leading-tight">
          <span className="text-mono text-slate">{current.n}</span>
          <span className="text-sm font-medium text-ink">{current.label}</span>
        </span>
      </button>
    </div>
  );
}
