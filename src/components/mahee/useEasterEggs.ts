import { useEffect } from "react";
import confetti from "canvas-confetti";

// type "hire" anywhere → confetti burst.
export function useEasterEggs() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    let buf = "";
    const target = "hire";
    const konami = "ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba";
    let kbuf = "";

    const onKey = (e: KeyboardEvent) => {
      // ignore when typing in inputs
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;

      if (e.key.length === 1) {
        buf = (buf + e.key.toLowerCase()).slice(-target.length);
        if (buf === target) {
          confetti({ particleCount: 200, spread: 90, origin: { y: 0.6 }, colors: ["#5b8cff","#8a63ff","#ffffff","#43d17a"] });
          buf = "";
        }
      }
      kbuf = (kbuf + e.key).slice(-konami.length);
      if (kbuf === konami) {
        document.documentElement.classList.toggle("dev-mode");
        confetti({ particleCount: 60, spread: 120, origin: { y: 0.5 } });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
