import { useRef, ReactNode, MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Magnetic interactive wrapper — gently pulls toward cursor on hover.
 * Works for buttons, anchors, or any clickable element.
 */
export function Magnetic({
  children,
  strength = 0.35,
  className,
  as: As = "div",
  ...rest
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
  as?: "div" | "a" | "button";
  [k: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 200, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 200, damping: 18, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set((e.clientX - cx) * strength);
    my.set((e.clientY - cy) * strength);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const MotionTag = motion[As] as typeof motion.div;
  return (
    <MotionTag
      ref={ref as never}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
