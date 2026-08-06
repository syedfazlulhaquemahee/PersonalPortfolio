import { motion } from "framer-motion";

const ITEMS = [
  { id: "work", label: "Work" },
  { id: "skairova", label: "Skairova" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function TopNav() {
  const goto = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const cycleAccent = () => {
    const root = document.documentElement;
    const cur = getComputedStyle(root).getPropertyValue("--accent-h") || "224";
    const next = (parseInt(cur, 10) + 40) % 360;
    root.style.setProperty("--accent-h", String(next));
    const blue = `hsl(${next} 100% 68%)`;
    const violet = `hsl(${(next + 40) % 360} 90% 68%)`;
    root.style.setProperty("--accent-blue", blue);
    root.style.setProperty("--accent-violet", violet);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[100]"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <nav className="glass rounded-full pl-2 pr-2 py-2 flex items-center gap-1 md:gap-2 shadow-2xl">
        <button
          onDoubleClick={cycleAccent}
          onClick={() => goto("hero")}
          data-cursor="HOME"
          className="rounded-full px-3 md:px-4 py-2 text-mono text-white/90 hover:text-white transition-colors"
          aria-label="Home. Double click to change accent color."
        >
          <span className="text-gradient font-bold tracking-widest">SM</span>
        </button>
        <span className="w-px h-5 bg-white/10 mx-1" />
        {ITEMS.map((i) => (
          <button
            key={i.id}
            onClick={() => goto(i.id)}
            className="hidden sm:inline-flex rounded-full px-3 md:px-4 py-2 text-sm text-mist hover:text-white transition-colors"
          >
            {i.label}
          </button>
        ))}
        <a
          href="/Syed_Mahee_Resume.pdf"
          download
          data-cursor="DOWNLOAD"
          className="ml-1 md:ml-2 rounded-full px-3 md:px-4 py-2 text-sm font-medium text-white"
          style={{ background: "linear-gradient(120deg,#5b8cff,#8a63ff)" }}
        >
          Resume
        </a>
      </nav>
    </motion.header>
  );
}
