import { motion } from "framer-motion";
import { Award, Crown, GraduationCap, Users } from "lucide-react";

const ITEMS = [
  { Icon: Crown, title: "Software Engineer — Skairova", body: "Bootstrapped, angel-raised AI booking startup.", tag: "Leadership" },
  { Icon: Award, title: "$25K Angel Round", body: "Closed institutional-grade angel on early prototype.", tag: "Milestone" },
  { Icon: GraduationCap, title: "Adelphi University", body: "Computer Science — shipped Adele campus-wide.", tag: "Academic" },
  { Icon: Users, title: "12K+ users impacted", body: "Across student, ops, and consumer products.", tag: "Impact" },
  { Icon: Award, title: "6 leadership roles", body: "Founder, tech lead, and org roles across communities.", tag: "Leadership" },
  { Icon: Crown, title: "24+ products shipped", body: "End-to-end from discovery to launch.", tag: "Craft" },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="text-mono text-mist">◈ Trophy case</p>
        <h2 className="text-display mt-4 text-4xl md:text-6xl">Awards & leadership.</h2>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
              className="group glass rounded-3xl p-6 relative overflow-hidden"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute -top-16 -right-16 size-48 rounded-full opacity-0 group-hover:opacity-40 transition-opacity"
                style={{ background: "radial-gradient(circle, rgba(91,140,255,0.6), transparent 60%)" }} />
              <div className="size-12 rounded-2xl flex items-center justify-center"
                style={{ background: "linear-gradient(120deg,#5b8cff,#8a63ff)" }}>
                <t.Icon className="size-5" />
              </div>
              <div className="mt-5 text-display text-xl">{t.title}</div>
              <p className="mt-2 text-sm text-mist">{t.body}</p>
              <div className="mt-5 text-mono text-mist">{t.tag}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
