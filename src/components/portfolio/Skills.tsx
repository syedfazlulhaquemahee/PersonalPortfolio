import { motion } from "framer-motion";
import { SectionLabel } from "./shared";

const groups = [
  {
    title: "IT Support & Systems",
    items: ["ServiceNow", "Jira", "Microsoft 365", "Active Directory", "Intune", "RDP", "PMS Admin"],
  },
  { title: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "SQL"] },
  { title: "Frameworks & Web", items: ["React", "Next.js", "Node.js", "Express", "REST APIs"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker", "Git", "CI/CD"] },
  { title: "AI / LLM", items: ["Gemini", "OpenAI API"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-32 lg:py-44 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="04" label="Toolkit" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mt-12 text-display text-5xl md:text-7xl lg:text-8xl"
        >
          The stack <em className="text-primary">I reach for</em>.
        </motion.h2>

        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline rounded-2xl overflow-hidden border border-hairline">
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="bg-background p-8 lg:p-10 group hover:bg-surface/60 transition-colors"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-foreground text-lg">{g.title}</h3>
                <span className="text-mono text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="text-sm px-3 py-1.5 rounded-full hairline text-foreground/80 group-hover:border-primary/30 transition-colors"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 hairline rounded-2xl p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <div className="text-mono text-muted-foreground">Education</div>
            <div className="mt-3 text-2xl md:text-3xl text-display">
              Adelphi University · Garden City, NY
            </div>
            <div className="mt-1 text-muted-foreground">
              BSc Computer Science (Software Engineering)
            </div>
          </div>
          <div className="text-mono text-primary text-base">Aug 2022 — May 2026</div>
        </motion.div>
      </div>
    </section>
  );
}
