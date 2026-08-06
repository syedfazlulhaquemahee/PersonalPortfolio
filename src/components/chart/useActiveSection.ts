import { useEffect, useState } from "react";

/**
 * Tracks which section is in view + overall scroll progress (0..1).
 * Uses IntersectionObserver on the section refs, and rAF-throttled scroll.
 */
export function useActiveSection(ids: string[]) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => !!n);

    if (nodes.length === 0) return;

    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        }
        let bestId = ids[0];
        let best = -1;
        for (const [id, ratio] of visible) {
          if (ratio > best) { best = ratio; bestId = id; }
        }
        const idx = ids.indexOf(bestId);
        if (idx >= 0) setActiveIndex(idx);
      },
      { threshold: [0.15, 0.35, 0.6, 0.85], rootMargin: "-20% 0px -40% 0px" }
    );
    nodes.forEach((n) => io.observe(n));

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ids]);

  return { activeIndex, progress };
}
