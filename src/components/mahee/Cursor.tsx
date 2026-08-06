import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOn(true);

    const pos = { x: -100, y: -100 };
    const t = { x: -100, y: -100 };

    const move = (e: MouseEvent) => {
      t.x = e.clientX; t.y = e.clientY;
      const el = e.target as HTMLElement | null;
      const i = el?.closest<HTMLElement>("a,button,[role=button],[data-cursor],input,textarea,select,video");
      if (i) {
        setHover(true);
        const c = i.getAttribute("data-cursor");
        if (c) setLabel(c);
        else if (i.tagName === "VIDEO") setLabel("PLAY");
        else if (i.tagName === "A") setLabel("VISIT");
        else setLabel("");
      } else { setHover(false); setLabel(""); }
    };
    window.addEventListener("mousemove", move);

    let raf = 0;
    const tick = () => {
      pos.x += (t.x - pos.x) * 0.22;
      pos.y += (t.y - pos.y) * 0.22;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${t.x}px,${t.y}px,0) translate(-50%,-50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${pos.x}px,${pos.y}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    document.documentElement.classList.add("has-custom-cursor");
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!on) return null;
  return (
    <>
      <div ref={dotRef} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[300] size-1.5 rounded-full"
        style={{ background: "#fff", boxShadow: "0 0 12px rgba(255,255,255,0.8)" }} />
      <div ref={ringRef} aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[299] flex items-center justify-center rounded-full transition-[width,height,background] duration-200"
        style={{
          width: hover ? 68 : 30, height: hover ? 68 : 30,
          border: "1px solid rgba(255,255,255,0.6)",
          background: hover ? "rgba(91,140,255,0.10)" : "transparent",
          backdropFilter: hover ? "blur(4px)" : "none",
        }}>
        {label && <span className="text-mono text-[10px] text-white">{label}</span>}
      </div>
    </>
  );
}
