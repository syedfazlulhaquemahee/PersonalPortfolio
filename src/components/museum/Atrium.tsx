import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * Atrium — kinetic sculpture built from ~120 floating plates.
 * Plates disperse around a central circle at rest, and assemble into
 * a tight cluster + logotype as the user scrolls through the atrium.
 * Uses pure SVG + framer-motion (no WebGL) so it stays 60fps everywhere.
 */

const PLATE_COUNT = 90;

type Plate = {
  angle: number;
  radius: number;
  size: number;
  rot: number;
  depth: number;
};

function makePlates(): Plate[] {
  return Array.from({ length: PLATE_COUNT }, (_, i) => {
    const angle = (i / PLATE_COUNT) * Math.PI * 2 + (i % 3) * 0.11;
    const radius = 160 + ((i * 37) % 260);
    const size = 8 + ((i * 13) % 34);
    const rot = ((i * 53) % 180) - 90;
    const depth = 0.4 + ((i * 7) % 60) / 100;
    return { angle, radius, size, rot, depth };
  });
}

export function Atrium() {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [plates] = useState<Plate[]>(() => makePlates());

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Assembly progress: 0 = dispersed / rest, 1 = tightly assembled behind title
  const assembly = useSpring(useTransform(scrollYProgress, [0, 0.5], [0, 1]), {
    stiffness: 60,
    damping: 22,
    mass: 0.6,
  });

  useEffect(() => setMounted(true), []);

  // parallax mouse
  const mouseX = useSpring(0, { stiffness: 40, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 40, damping: 20 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set(((e.clientX - cx) / cx) * 20);
      mouseY.set(((e.clientY - cy) / cy) * 20);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.35], [40, 0]);
  const skylightOpacity = useTransform(scrollYProgress, [0, 0.6], [0.9, 0.3]);

  return (
    <section
      id="atrium"
      ref={ref}
      className="relative min-h-[180svh]"
      aria-label="Atrium"
    >
      {/* pinned viewport */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden marble">
        {/* Skylight beams */}
        <motion.div
          style={{ opacity: skylightOpacity }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            className="absolute inset-x-0 -top-40 h-[70%]"
            style={{
              background:
                "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(255,255,255,1), rgba(247,247,245,0) 60%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-full opacity-60"
            style={{
              background:
                "conic-gradient(from 210deg at 50% -20%, transparent 0deg, rgba(45,107,255,0.05) 10deg, transparent 20deg, transparent 340deg, rgba(45,107,255,0.05) 350deg, transparent 360deg)",
              filter: "blur(30px)",
            }}
          />
        </motion.div>

        {/* Floor reflection */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(240,240,235,0.7) 60%, rgba(230,230,225,0.9) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px"
          style={{ background: "rgba(0,0,0,0.06)" }}
        />

        {/* Sculpture */}
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-[min(90vw,900px)] aspect-square">
            {/* rotating hairline ring */}
            <motion.div
              className="absolute inset-0 rounded-full border border-hairline"
              animate={{ rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
              style={{
                borderStyle: "dashed",
                borderColor: "rgba(0,0,0,0.06)",
              }}
            />
            <div className="absolute inset-[8%] rounded-full border border-hairline" />
            <div className="absolute inset-[16%] rounded-full border border-hairline opacity-70" />

            {/* Plates */}
            {mounted &&
              plates.map((p, i) => (
                <Plate key={i} plate={p} idx={i} assembly={assembly} />
              ))}

            {/* Center emblem */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-4 rounded-full bg-accent-blue" />
              <motion.div
                className="absolute size-40 rounded-full border border-accent-blue/30"
                animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Title carved in glass */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute inset-x-0 bottom-[14%] flex flex-col items-center px-6 text-center pointer-events-none"
        >
          <p className="text-mono text-slate mb-3">Hall 00 · Atrium</p>
          <h1 className="text-display text-ink text-[clamp(3rem,10vw,8rem)] tracking-tighter">
            Syed <em className="italic font-normal text-accent-blue">Mahee</em>
          </h1>
          <p className="mt-4 text-slate text-base md:text-lg max-w-xl">
            Software Engineer · Founder · AI Builder
          </p>
        </motion.div>

        {/* Top eyebrow */}
        <div className="absolute top-8 inset-x-0 flex items-center justify-between px-8 text-mono text-slate">
          <span>Est. 2026</span>
          <span className="hidden sm:inline">The Museum — Wing I</span>
          <span>Ronkonkoma, NY</span>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-mono text-slate">
          <span>Scroll to enter</span>
          <motion.span
            className="block w-px h-8 bg-ink/40 origin-top"
            animate={{ scaleY: [0.2, 1, 0.2] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* opening quote */}
        <div className="absolute top-[10%] right-6 md:right-16 max-w-xs text-right hidden md:block">
          <p className="text-ink/80 text-base md:text-lg leading-snug font-normal">
            "I don't just build software.<br />
            <em className="italic">I design experiences people remember.</em>"
          </p>
        </div>
      </div>
    </section>
  );
}

function Plate({
  plate,
  idx,
  assembly,
}: {
  plate: Plate;
  idx: number;
  assembly: ReturnType<typeof useSpring>;
}) {
  // At rest (assembly = 0): scattered on ring at (radius, angle)
  // At full assembly (1): pulled into a tight ellipse cloud behind the title
  const x = useTransform(assembly, (a) => {
    const dispersed = Math.cos(plate.angle) * plate.radius;
    const assembled = Math.cos(plate.angle) * (60 + ((idx * 11) % 180));
    return dispersed * (1 - a) + assembled * a;
  });
  const y = useTransform(assembly, (a) => {
    const dispersed = Math.sin(plate.angle) * plate.radius;
    const assembled = Math.sin(plate.angle) * (30 + ((idx * 7) % 90));
    return dispersed * (1 - a) + assembled * a;
  });
  const rot = useTransform(assembly, (a) => plate.rot * (1 - a) + plate.rot * 0.2 * a);
  const scale = useTransform(assembly, (a) => 1 + a * 0.15);
  const opacity = useTransform(assembly, (a) => 0.85 - a * 0.25);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2"
      style={{
        x,
        y,
        rotate: rot,
        scale,
        opacity,
        width: plate.size,
        height: plate.size * (0.4 + plate.depth * 0.4),
        translateX: "-50%",
        translateY: "-50%",
        background:
          "linear-gradient(140deg, rgba(255,255,255,0.95), rgba(230,232,235,0.7))",
        borderRadius: 2,
        boxShadow:
          "0 1px 2px rgba(0,0,0,0.04), 0 6px 18px rgba(0,0,0,0.05)",
        border: "1px solid rgba(0,0,0,0.05)",
      }}
      animate={{ y: [`0px`, `-6px`, `0px`] }}
      transition={{
        duration: 4 + (idx % 5),
        repeat: Infinity,
        ease: "easeInOut",
        delay: (idx % 10) * 0.15,
      }}
    />
  );
}
