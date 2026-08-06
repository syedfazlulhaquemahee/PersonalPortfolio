import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

const METRICS = [
  { label: "Projects shipped", value: 24, suffix: "+" },
  { label: "Users impacted", value: 12000, suffix: "+" },
  { label: "Leadership roles", value: 6, suffix: "" },
  { label: "Technologies", value: 30, suffix: "+" },
  { label: "Years coding", value: 8, suffix: "" },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });
  const display = useTransform(spring, (v) => {
    const n = Math.round(v);
    return n >= 1000 ? n.toLocaleString() + suffix : n + suffix;
  });
  useEffect(() => { if (inView) mv.set(to); }, [inView, mv, to]);
  return <motion.span ref={ref}>{display}</motion.span>;
}

export function Metrics() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="glass rounded-3xl p-6 md:p-10 grid grid-cols-2 md:grid-cols-5 gap-6">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-display text-4xl md:text-5xl text-gradient">
                <CountUp to={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-2 text-mono text-mist">{m.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
