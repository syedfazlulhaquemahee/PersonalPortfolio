import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Disable on touch devices
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let hover = false;
    let magnetTarget: HTMLElement | null = null;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;

      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      const mag = el?.closest?.("[data-magnetic]") as HTMLElement | null;
      const interactive = el?.closest?.(
        "a, button, input, textarea, [role='button']"
      ) as HTMLElement | null;
      hover = !!interactive || !!mag;
      magnetTarget = mag;
    };

    const raf = () => {
      // magnetic pull
      if (magnetTarget) {
        const r = magnetTarget.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = cx - x;
        const dy = cy - y;
        const dist = Math.hypot(dx, dy);
        if (dist < 60) {
          x += dx * 0.25;
          y += dy * 0.25;
        }
      }

      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
      }
      if (ring.current) {
        const scale = hover ? 1.9 : 1;
        ring.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${scale})`;
        ring.current.style.opacity = hover ? "0.9" : "0.35";
      }
      requestAnimationFrame(raf);
    };
    const id = requestAnimationFrame(raf);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        className="fixed left-0 top-0 z-[9998] pointer-events-none size-9 rounded-full border border-ink/60 transition-[opacity] duration-200"
        style={{ mixBlendMode: "difference" }}
        aria-hidden
      />
      <div
        ref={dot}
        className="fixed left-0 top-0 z-[9999] pointer-events-none size-2 rounded-full bg-ink"
        style={{ mixBlendMode: "difference" }}
        aria-hidden
      />
    </>
  );
}
