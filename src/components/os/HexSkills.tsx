import { motion } from "framer-motion";

type Skill = { name: string; level: number; group: string };

const SKILLS: Skill[] = [
  { name: "React", level: 95, group: "Frontend" },
  { name: "TypeScript", level: 92, group: "Language" },
  { name: "Next.js", level: 90, group: "Frontend" },
  { name: "Node.js", level: 88, group: "Backend" },
  { name: "Python", level: 90, group: "Language" },
  { name: "LLMs / RAG", level: 88, group: "AI" },
  { name: "Postgres", level: 85, group: "Data" },
  { name: "Supabase", level: 88, group: "Data" },
  { name: "AWS", level: 78, group: "Cloud" },
  { name: "Docker", level: 76, group: "Cloud" },
  { name: "Java", level: 80, group: "Language" },
  { name: "SQL", level: 88, group: "Data" },
  { name: "REST APIs", level: 92, group: "Backend" },
  { name: "Gemini", level: 88, group: "AI" },
  { name: "OpenAI", level: 88, group: "AI" },
];

function Hex({ skill, i }: { skill: Skill; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: i * 0.03, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08, y: -4 }}
      className="relative flex items-center justify-center"
      style={{
        width: 128,
        height: 148,
        clipPath:
          "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        background:
          "linear-gradient(180deg, oklch(1 0 0 / 0.06), oklch(1 0 0 / 0.02))",
        border: "1px solid oklch(0.86 0.16 200 / 0.25)",
      }}
    >
      <div
        className="absolute inset-[1px] flex flex-col items-center justify-center gap-1 text-center px-3"
        style={{
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          background:
            "radial-gradient(circle at 50% 30%, oklch(0.86 0.16 200 / 0.08), transparent 70%)",
        }}
      >
        <div className="text-mono text-muted-foreground text-[9px]">
          {skill.group}
        </div>
        <div className="text-display text-base leading-tight">
          {skill.name}
        </div>
        <div className="text-mono text-neon text-[10px]">{skill.level}%</div>
      </div>
    </motion.div>
  );
}

export function HexSkills() {
  // arrange in staggered rows of 5 / 4 / 5 / 4 (mobile stacks)
  return (
    <div className="flex flex-wrap justify-center gap-x-2 gap-y-3 md:gap-x-3 md:gap-y-4 max-w-4xl mx-auto">
      {SKILLS.map((s, i) => (
        <div
          key={s.name}
          className={i % 9 >= 5 ? "md:translate-y-[-18px]" : ""}
        >
          <Hex skill={s} i={i} />
        </div>
      ))}
    </div>
  );
}
