import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const STOPS = [
  {
    year: "2022",
    title: "Adelphi — Computer Science",
    body: "Started my BSc. First real algorithms class, first real all-nighter.",
  },
  {
    year: "2023",
    title: "Bridges to Adelphi · CS Tutor",
    body: "Mentored neurodiverse CS students. Learned patience is a technical skill.",
  },
  {
    year: "2024",
    title: "Academic Supervisor",
    body: "Supervised 10 peer coaches. Built an automated report-management system on the side.",
  },
  {
    year: "2025",
    title: "Technologist · Adelphi University",
    body: "Supported 100+ faculty on Moodle, Panopto, Zoom. Developed Adele, Adelphi's AI chatbot.",
  },
  {
    year: "2025",
    title: "Founded Skairova",
    body: "AI-powered flight booking platform. Raised $25K angel. Sole engineer.",
  },
  {
    year: "2026",
    title: "IT Support Specialist · Clarion Hotel",
    body: "Administer Choice Advantage PMS for a 290-room hotel. Trained 30+ employees.",
  },
  {
    year: "2026 →",
    title: "Next chapter",
    body: "Open to full-time roles, collaborations, and the occasional weird side project.",
  },
];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-70%"]);

  return (
    <section
      id="journey"
      ref={ref}
      className="relative bg-paper-2"
      aria-label="Journey hallway"
      style={{ height: `${STOPS.length * 60}vh` }}
    >
      <div className="sticky top-0 h-[100svh] flex flex-col overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-16">
          <p className="text-mono text-slate hall-eyebrow">Hall 05 · Journey</p>
          <h2 className="text-display mt-6 text-3xl md:text-5xl lg:text-6xl max-w-3xl">
            A hallway. Walk forward — time moves with you.
          </h2>
        </div>

        {/* perspective floor */}
        <div className="relative flex-1 mt-8">
          <div
            className="absolute inset-x-0 bottom-0 h-[50%]"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.04) 100%)",
            }}
          />
          {/* center rail */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-hairline" />

          <motion.div
            style={{ x }}
            className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-16 md:gap-24 pl-[10vw] pr-[10vw] will-change-transform"
          >
            {STOPS.map((s, i) => (
              <div
                key={s.title}
                className="shrink-0 w-[72vw] md:w-[440px] relative"
              >
                {/* connector marker */}
                <div className="absolute left-6 top-0 flex flex-col items-center">
                  <div className="size-3 rounded-full bg-accent-blue" />
                  <div className="w-px flex-1 bg-hairline mt-2 h-24" />
                </div>

                <div className="ml-16 rounded-2xl bg-white border border-hairline p-6 md:p-8 soft-shadow">
                  <div className="text-mono text-slate">Stop {String(i + 1).padStart(2, "0")} · {s.year}</div>
                  <h3 className="mt-3 text-display text-2xl md:text-3xl text-ink">{s.title}</h3>
                  <p className="mt-3 text-slate leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* progress bar */}
        <div className="px-6 md:px-10 pb-8">
          <div className="h-px bg-hairline overflow-hidden">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
              className="h-px bg-ink"
            />
          </div>
          <div className="flex justify-between text-mono text-slate mt-2">
            <span>Beginning</span>
            <span>Now</span>
          </div>
        </div>
      </div>
    </section>
  );
}
