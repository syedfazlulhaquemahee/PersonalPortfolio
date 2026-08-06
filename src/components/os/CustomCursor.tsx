import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: glowing cyan orb that follows the mouse.
 * - Expands on interactive elements.
 * - Shows contextual label ("OPEN", "VISIT") based on data-cursor or element type.
 * - Disabled on touch devices.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;
    setEnabled(true);

    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      const el = e.target as HTMLElement | null;
      if (!el) return;
      const interactive = el.closest<HTMLElement>(
        "a, button, [role=button], [data-cursor], input, textarea, select",
      );
      if (interactive) {
        setHover(true);
        const custom = interactive.getAttribute("data-cursor");
        if (custom) setLabel(custom);
        else if (interactive.tagName === "A") setLabel("VISIT");
        else setLabel("OPEN");
      } else {
        setHover(false);
        setLabel("");
      }
    };

    window.addEventListener("mousemove", onMove);

    let raf = 0;
    const tick = () => {
      pos.x += (target.x - pos.x) * 0.28;
      pos.y += (target.y - pos.y) * 0.28;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Hide native cursor on interactive surfaces
    document.documentElement.classList.add("has-custom-cursor");

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[300] size-1.5 rounded-full bg-neon"
        style={{ boxShadow: "0 0 12px var(--neon)" }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[299] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200"
        style={{
          width: hover ? 72 : 34,
          height: hover ? 72 : 34,
          border: "1px solid var(--neon)",
          background: hover ? "oklch(0.86 0.16 200 / 0.10)" : "transparent",
          boxShadow: hover
            ? "0 0 30px oklch(0.86 0.16 200 / 0.35), inset 0 0 20px oklch(0.86 0.16 200 / 0.15)"
            : "0 0 10px oklch(0.86 0.16 200 / 0.15)",
        }}
      >
        {label && (
          <span className="text-mono text-[10px] tracking-[0.2em] text-neon">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
