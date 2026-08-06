import { useEffect, useRef } from "react";

/**
 * Interactive halftone ink-dot field. Cheap 2D canvas — dots displace toward
 * the cursor with a smooth falloff. Editorial, paper-like aesthetic.
 */
export function InkCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    const cvs = canvas;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999, active: false };
    const target = { x: -9999, y: -9999 };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const SPACING = isMobile ? 26 : 22;
    const RADIUS_BASE = isMobile ? 1.1 : 1.2;
    const INFLUENCE = isMobile ? 140 : 200;

    function resize() {
      const rect = cvs.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cvs.width = Math.floor(width * dpr);
      cvs.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e: PointerEvent) {
      const rect = cvs.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      mouse.active = true;
    }
    function onLeave() {
      mouse.active = false;
      target.x = -9999;
      target.y = -9999;
    }

    let t = 0;
    function frame() {
      t += 0.005;
      mouse.x += (target.x - mouse.x) * 0.12;
      mouse.y += (target.y - mouse.y) * 0.12;

      ctx!.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * SPACING;
          const y = j * SPACING;
          const drift = reduced ? 0 : Math.sin(t + i * 0.35 + j * 0.4) * 0.6;

          let dx = 0;
          let dy = 0;
          let scale = 1;
          if (mouse.active) {
            const vx = x - mouse.x;
            const vy = y - mouse.y;
            const dist = Math.hypot(vx, vy);
            if (dist < INFLUENCE) {
              const f = 1 - dist / INFLUENCE;
              const pull = f * f * 14;
              const n = dist === 0 ? 1 : 1 / dist;
              dx = -vx * n * pull;
              dy = -vy * n * pull;
              scale = 1 + f * 2.2;
            }
          }

          const r = (RADIUS_BASE + drift * 0.15) * scale;
          const alpha = 0.22 + (scale - 1) * 0.35;
          ctx!.beginPath();
          ctx!.fillStyle = `rgba(120, 220, 240,${Math.min(alpha, 0.85)})`;

          ctx!.arc(x + dx, y + dy, Math.max(0.3, r), 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      raf = requestAnimationFrame(frame);
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className={`pointer-events-none ${className}`}
      aria-hidden
    />
  );
}
