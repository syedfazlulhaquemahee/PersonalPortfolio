import { useEffect, useState } from "react";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const h = () => setReduced(m.matches);
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  return reduced;
}

export function useIsLowPower() {
  const [low, setLow] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 768px)");
    const update = () => {
      const isMobile = mql.matches;
      const lowMem =
        typeof navigator !== "undefined" &&
        // @ts-expect-error non-standard
        ((navigator.deviceMemory && navigator.deviceMemory < 4) ||
          (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4));
      setLow(Boolean(isMobile || lowMem));
    };
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);
  return low;
}
