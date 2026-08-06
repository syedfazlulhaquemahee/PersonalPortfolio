import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { GlobeStill } from "./GlobeStill";

const LazyGlobe = lazy(() =>
  import("./GlobeSceneImpl").then((m) => ({ default: m.GlobeSceneImpl }))
);

type Props = { activeIndex: number; progress: number };

/** Persistent 3D globe fixed behind content on desktop. Lazy-loaded. */
export function GlobeScene(props: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Only ship WebGL to viewports >= 768px.
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => setEnable3D(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none fixed inset-y-0 right-0 z-0 w-full md:w-[45vw]"
      style={{ background: "var(--night)" }}
    >
      {/* SVG still frame — always painted as an immediate fallback */}
      <div className="absolute inset-0 flex items-center justify-center opacity-70">
        <div className="aspect-square w-[70%] max-w-[520px]">
          <GlobeStill />
        </div>
      </div>

      {enable3D && (
        <Suspense fallback={null}>
          <LazyGlobe {...props} paused={!visible} />
        </Suspense>
      )}

      {/* soft fade into paper on the left seam (desktop) */}
      <div
        aria-hidden
        className="hidden md:block absolute inset-y-0 left-0 w-40"
        style={{
          background:
            "linear-gradient(to right, var(--chart-paper) 0%, rgba(228,231,228,0) 100%)",
        }}
      />
    </div>
  );
}
