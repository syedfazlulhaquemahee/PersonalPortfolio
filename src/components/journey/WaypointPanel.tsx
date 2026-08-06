import { motion, useScroll, useTransform, MotionValue, useReducedMotion } from "framer-motion";
import { useRef, ReactNode } from "react";

type Side = "left" | "right" | "center";

export function WaypointPanel({
  index,
  side = "left",
  children,
  tall = false,
}: {
  index: number;
  total?: number;
  side?: Side;
  children: (p: { progress: MotionValue<number> }) => ReactNode;
  tall?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const focus = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0, 1, 1, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.88, 1.0], [0, 1, 1, 0]);
  const xFrom = reduced ? 0 : side === "left" ? -60 : side === "right" ? 60 : 0;
  const yFrom = reduced ? 0 : 40;
  const x = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [xFrom, 0, 0, -xFrom]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [yFrom, 0, 0, -yFrom]);

  const justify =
    side === "right" ? "md:justify-end" : side === "center" ? "md:justify-center" : "md:justify-start";

  return (
    <section
      ref={ref}
      id={`wp-${index}`}
      data-wp={index}
      className={`relative overflow-hidden ${tall ? "min-h-[160vh]" : "min-h-screen"} flex items-center justify-center px-6 md:px-16 lg:px-24 ${justify} mb-16 md:mb-24`}
    >
      <motion.div
        style={{ opacity, x, y }}
        className={`relative ${side === "center" ? "max-w-3xl md:mx-auto" : "max-w-xl lg:max-w-2xl"} w-full mx-auto`}
      >

        {/* readability scrim — soft dark halo behind text, no hard edges */}
        <div
          aria-hidden
          className="absolute -inset-x-12 -inset-y-10 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(5,6,13,0.85)_0%,rgba(5,6,13,0.55)_55%,rgba(5,6,13,0)_85%)] backdrop-blur-[2px]"
        />
        {children({ progress: focus })}
      </motion.div>

    </section>
  );
}
