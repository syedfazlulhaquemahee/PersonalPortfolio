import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, User, Briefcase, Cpu, Mail, Download, Github, Linkedin, FileText } from "lucide-react";

type Cmd = {
  id: string;
  label: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    onClose();
  };

  const cmds: Cmd[] = useMemo(
    () => [
      { id: "about", label: "Go to About", hint: "/about", icon: User, run: () => jump("about") },
      { id: "work", label: "Open Selected Work", hint: "/work", icon: Briefcase, run: () => jump("work") },
      { id: "experience", label: "View Experience", hint: "/experience", icon: FileText, run: () => jump("experience") },
      { id: "skills", label: "View Toolkit", hint: "/skills", icon: Cpu, run: () => jump("skills") },
      { id: "contact", label: "Contact Syed", hint: "/contact", icon: Mail, run: () => jump("contact") },
      { id: "resume", label: "Download resume.pdf", hint: "cmd:download", icon: Download, run: () => { window.location.href = "/Syed_Mahee_Resume.pdf"; onClose(); } },
      { id: "gh", label: "Open GitHub", hint: "cmd:external", icon: Github, run: () => { window.open("https://github.com/syedfazlulhaquemahee?tab=repositories", "_blank"); onClose(); } },
      { id: "li", label: "Open LinkedIn", hint: "cmd:external", icon: Linkedin, run: () => { window.open("https://linkedin.com/in/syedmahee", "_blank"); onClose(); } },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onClose],
  );

  const filtered = cmds.filter((c) =>
    (c.label + " " + c.hint).toLowerCase().includes(q.toLowerCase()),
  );

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[150] bg-background/70 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -12, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg glass rounded-2xl neon-ring overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-hairline">
              <span className="text-mono text-neon">›</span>
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filtered[0]) filtered[0].run();
                }}
                placeholder="Type a command or search…"
                className="flex-1 bg-transparent outline-none text-foreground placeholder:text-foreground/40 text-base"
              />
              <kbd className="text-mono opacity-60">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <li className="px-4 py-6 text-center text-foreground/50 text-sm">
                  No matching command.
                </li>
              )}
              {filtered.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={c.run}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-neon transition-colors text-left"
                  >
                    <c.icon className="size-4 opacity-70" />
                    <span className="flex-1">{c.label}</span>
                    <span className="text-mono text-foreground/40">{c.hint}</span>
                    <ArrowRight className="size-3.5 opacity-50" />
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
