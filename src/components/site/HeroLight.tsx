import { useEffect, useState } from "react";
import LightRays from "./LightRays";

/**
 * The key light behind the page.
 *
 * LightRays is a full-viewport fragment shader with per-pixel noise and
 * distortion. Measured on a throttled phone profile it halved the frame rate
 * (31fps, 94 janky frames vs 60fps and none without it), so touch devices get
 * a static CSS approximation of the same light cone instead — no per-frame GPU
 * work, visually very close at phone size.
 *
 * Pointer devices keep the real shader.
 */
function useWantsShader() {
  // Starts false so SSR and the first client render agree; upgrades after mount.
  const [wants, setWants] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const decide = () => setWants(fine.matches && !still.matches);
    decide();
    fine.addEventListener("change", decide);
    still.addEventListener("change", decide);
    return () => {
      fine.removeEventListener("change", decide);
      still.removeEventListener("change", decide);
    };
  }, []);

  return wants;
}

export function HeroLight() {
  const useShader = useWantsShader();

  if (!useShader) {
    return (
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(70% 45% at 50% -8%, rgba(200,255,94,0.16) 0%, rgba(200,255,94,0.06) 38%, transparent 72%)",
        }}
      />
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0" aria-hidden>
      {/* The shader runs per pixel over the whole viewport every frame, and
          measured as roughly half the frame budget while scrolling. dprCap is
          the biggest lever — 1 instead of 2 is a quarter of the fragment work
          on a retina display — and the noise/distortion terms are extra
          per-pixel maths for detail that is barely visible at this opacity. */}
      <LightRays
        raysOrigin="top-center"
        raysColor="#C8FF5E"
        raysSpeed={0.9}
        lightSpread={0.45}
        rayLength={1.5}
        fadeDistance={1.6}
        followMouse
        mouseInfluence={0.08}
        noiseAmount={0}
        distortion={0}
        dprCap={1}
      />
    </div>
  );
}
