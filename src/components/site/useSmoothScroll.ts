import { useEffect } from "react";

const isTouchDevice = () =>
  typeof window !== "undefined" &&
  (window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window);

/**
 * Apple-style inertial smooth scrolling.
 *
 * Desktop: Lenis glides wheel/trackpad input.
 * Mobile / touch: native momentum scrolling feels best (Apple's own sites
 * use native scrolling on iOS). We skip Lenis there so touch physics aren't
 * doubled or overscrolled.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Touch devices get native momentum scrolling — no JS smoothing.
    if (isTouchDevice()) return;

    let destroyed = false;
    let cleanup = () => {};

    (async () => {
      const Lenis = (await import("lenis")).default;
      if (destroyed) return;

      const lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      // CSS smooth scrolling fights Lenis — turn it off while Lenis is alive.
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";

      let raf = requestAnimationFrame(function tick(time: number) {
        lenis.raf(time);
        raf = requestAnimationFrame(tick);
      });

      const onClick = (e: MouseEvent) => {
        const target = (e.target as HTMLElement | null)?.closest?.(
          'a[href^="#"]'
        ) as HTMLAnchorElement | null;
        if (!target) return;
        const hash = target.getAttribute("href");
        if (!hash || hash === "#") return;
        const el = document.querySelector(hash);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -88, duration: 1.4 });
      };
      document.addEventListener("click", onClick);

      cleanup = () => {
        document.removeEventListener("click", onClick);
        cancelAnimationFrame(raf);
        html.style.scrollBehavior = prevBehavior;
        lenis.destroy();
      };
    })();

    return () => {
      destroyed = true;
      cleanup();
    };
  }, []);
}
