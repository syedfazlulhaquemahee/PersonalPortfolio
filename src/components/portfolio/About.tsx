import { motion } from "framer-motion";
import { SectionLabel, Reveal } from "./shared";

export function About() {
  return (
    <section id="about" className="relative py-32 lg:py-44 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="01" label="About" />

        <div className="mt-12 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-display text-3xl md:text-5xl lg:text-6xl leading-[1.05] text-foreground/95">
                I build <em className="text-primary">full-stack</em> and{" "}
                <em className="text-primary">AI-integrated</em> products end-to-end — from the
                idea, through the architecture, to the thing people actually click.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-10 max-w-2xl text-lg text-muted-foreground leading-relaxed">
                I graduated with a BSc in Computer Science (Software Engineering) from Adelphi
                University in May 2026, based in New York. I work at{" "}
                <span className="text-foreground">Skairova</span>, an AI-powered flight booking
                platform, and across IT systems support, LLM integration, and product
                development. I like building tools that ship and teaching what I learn along the
                way.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 lg:pt-4">
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-px bg-hairline rounded-xl overflow-hidden">
              {[
                { k: "Currently", v: "Software Engineer, Skairova" },
                { k: "Degree", v: "BSc CS, Adelphi" },
                { k: "Based", v: "Ronkonkoma, NY" },
                { k: "Focus", v: "Full-stack · AI" },
              ].map((item, i) => (
                <motion.div
                  key={item.k}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="bg-background p-5"
                >
                  <div className="text-mono text-muted-foreground">{item.k}</div>
                  <div className="mt-2 text-foreground text-sm">{item.v}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
