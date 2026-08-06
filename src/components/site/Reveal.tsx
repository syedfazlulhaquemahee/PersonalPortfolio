import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
  type CSSProperties,
} from "react";

type Variant = "fade-up" | "blur" | "mask" | "scale" | "tilt" | "slide-left" | "slide-right";

export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  variant = "fade-up",
  duration = 620,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  variant?: Variant;
  duration?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            if (once) io.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const ease = "cubic-bezier(0.16, 1, 0.3, 1)";
  const base: CSSProperties = {
    transitionProperty: "opacity, transform, filter, clip-path",
    transitionDuration: `${duration}ms`,
    transitionTimingFunction: ease,
    transitionDelay: `${delay}ms`,
    willChange: "opacity, transform, filter, clip-path",
  };

  const hidden: Record<Variant, CSSProperties> = {
    "fade-up": {
      opacity: 0,
      transform: "translate3d(0, 22px, 0) scale(0.995)",
      filter: "blur(6px)",
    },
    blur: { opacity: 0, transform: "translate3d(0, 12px, 0)", filter: "blur(12px)" },
    mask: { opacity: 0, clipPath: "inset(0 0 100% 0)", transform: "translate3d(0, 8px, 0)" },
    scale: { opacity: 0, transform: "scale(0.965)", filter: "blur(6px)" },
    tilt: {
      opacity: 0,
      transform: "perspective(1200px) rotateX(10deg) translate3d(0, 18px, 0)",
      filter: "blur(6px)",
    },
    "slide-left": { opacity: 0, transform: "translate3d(-32px, 0, 0)", filter: "blur(6px)" },
    "slide-right": { opacity: 0, transform: "translate3d(32px, 0, 0)", filter: "blur(6px)" },
  };

  const shown: CSSProperties = {
    opacity: 1,
    transform: "none",
    filter: "none",
    clipPath: variant === "mask" ? "inset(0 0 0 0)" : "none",
  };

  const Comp = Tag as any;
  return (
    <Comp
      ref={ref as any}
      className={className}
      style={{ ...base, ...(visible ? shown : hidden[variant]) }}
    >
      {children}
    </Comp>
  );
}

/**
 * Word-by-word reveal for headlines. Each word slides + clip-masks up with stagger.
 * Preserves inline markup by splitting on whitespace only at the top level.
 */
export function TextReveal({
  children,
  className = "",
  as: Tag = "span",
  delay = 0,
  stagger = 48,
  duration = 680,
}: {
  children: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  stagger?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = children.split(/(\s+)/);
  const Comp = Tag as any;

  return (
    <Comp
      ref={ref as any}
      className={className}
      aria-label={children}
      style={{ display: "inline-block" }}
    >
      {words.map((w, i) => {
        if (/^\s+$/.test(w)) return <span key={i}> </span>;
        return (
          <span
            key={i}
            aria-hidden
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "bottom",
              lineHeight: 1.05,
              paddingLeft: "0.24em",
              paddingRight: "0.46em",
              marginLeft: "-0.24em",
              marginRight: "-0.46em",
              // room for descenders (g, y, p) so they never get clipped
              paddingBottom: "0.22em",
              marginBottom: "-0.22em",
              paddingTop: "0.06em",
              marginTop: "-0.06em",
            }}
          >
            <span
              className={
                className.includes("text-gradient") ? "text-reveal-gradient-word" : undefined
              }
              style={{
                display: "inline-block",
                transform: visible ? "translate3d(0,0,0)" : "translate3d(0,108%,0)",
                filter: visible ? "blur(0px)" : "blur(4px)",
                opacity: visible ? 1 : 0,
                transition: `transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay + i * stagger}ms, opacity ${duration * 0.8}ms cubic-bezier(0.16,1,0.3,1) ${delay + i * stagger}ms, filter ${duration * 0.8}ms cubic-bezier(0.16,1,0.3,1) ${delay + i * stagger}ms`,
                willChange: "transform, opacity, filter",
              }}
            >
              {w}
            </span>
          </span>
        );
      })}
    </Comp>
  );
}

/**
 * Gradient hairline divider that animates its width & shimmer when scrolled into view.
 */
export function SectionDivider({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`mx-auto max-w-6xl px-6 md:px-8 ${className}`} aria-hidden>
      <div className="relative h-px overflow-hidden">
        <div
          className="absolute inset-y-0 left-0"
          style={{
            width: visible ? "100%" : "0%",
            transition: "width 1600ms cubic-bezier(0.16,1,0.3,1)",
            background:
              "linear-gradient(90deg, transparent, color-mix(in oklab, var(--accent-2) 40%, transparent) 20%, color-mix(in oklab, var(--accent-1) 60%, transparent) 50%, color-mix(in oklab, var(--accent-3) 40%, transparent) 80%, transparent)",
          }}
        />
        {visible && (
          <div
            className="absolute inset-y-0 -left-1/3 w-1/3"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
              animation: "divider-shine 2.2s ease-out 400ms 1 forwards",
            }}
          />
        )}
      </div>
    </div>
  );
}
