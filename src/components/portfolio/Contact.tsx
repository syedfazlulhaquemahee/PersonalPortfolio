import { motion } from "framer-motion";
import { Mail, Linkedin, Globe, ArrowUpRight } from "lucide-react";
import { SectionLabel, MagneticButton } from "./shared";
import { LockedPhoneButton } from "@/components/PhoneRequestDialog";

const links = [
  { icon: Mail, label: "mahisyed077@gmail.com", href: "mailto:mahisyed077@gmail.com" },
  { icon: Linkedin, label: "linkedin.com/in/syedmahee", href: "https://linkedin.com/in/syedmahee" },
  { icon: Globe, label: "skairova.com", href: "https://skairova.com" },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-32 lg:py-44 px-6 lg:px-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="05" label="Contact" />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="mt-12 text-display text-6xl md:text-8xl lg:text-[11rem] leading-[0.9]"
        >
          Let's build <em className="text-primary">something</em>.
        </motion.h2>

        <div className="mt-16 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              I'm always open to interesting full-stack work, AI product builds, and conversations
              with other founders. Easiest way to reach me is email — I read everything.
            </p>
            <div className="mt-10">
              <MagneticButton href="mailto:mahisyed077@gmail.com">
                Send me an email
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ul className="space-y-px hairline rounded-xl overflow-hidden">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center justify-between gap-4 p-5 bg-background hover:bg-surface transition-colors group"
                  >
                    <span className="flex items-center gap-4">
                      <l.icon className="size-4 text-primary" />
                      <span className="text-foreground">{l.label}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </a>
                </li>
              ))}
              <li>
                <LockedPhoneButton className="flex items-center justify-between gap-4 p-5 bg-background hover:bg-surface transition-colors group w-full text-left" />
              </li>
            </ul>
          </div>
        </div>

        <footer className="mt-32 pt-8 border-t border-hairline flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-mono text-muted-foreground">
          <div>© 2026 Syed Mahee · Ronkonkoma, NY</div>
          <div>Designed & built from scratch</div>
        </footer>
      </div>
    </section>
  );
}
