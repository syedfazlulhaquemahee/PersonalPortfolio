import {
  ArrowUpRight,
  Mail,
  Linkedin,
  Github,
  Globe,
  FileDown,
  type LucideIcon,
} from "lucide-react";
import { Reveal, TextReveal } from "./Reveal";
import { PaperPlane, WavyDivider } from "./Decor";

export function Contact() {
  return (
    // No bottom padding on the section: the footer below supplies the closing
    // space, so the section's own pb was stacking on top of it and leaving a
    // dead band under the copyright.
    <section id="contact" className="relative pt-24 md:pt-36 pb-0 hairline-t overflow-hidden">
      <WavyDivider className="absolute inset-x-0 top-4 h-16 opacity-60" />
      <PaperPlane className="absolute right-6 md:right-16 top-24 h-20 w-20 md:h-28 md:w-28 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <div className="text-mono">CONTACT</div>
        </Reveal>

        <h2 className="text-display mt-4 pb-2 text-[clamp(2.5rem,10vw,6rem)] leading-[1.02]">
          <TextReveal as="span" delay={100}>
            Let's build
          </TextReveal>
          <br />
          <TextReveal as="span" className="text-gradient" delay={500}>
            something real.
          </TextReveal>
        </h2>

        <Reveal delay={180}>
          <p className="mt-8 text-lg text-[color:var(--ink-soft)] measure">
            I'm looking for full-time software engineering roles. If you're hiring — or just want to
            talk shop — I'll reply the same day.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <a
            href="mailto:mahisyed077@gmail.com"
            className="mt-12 inline-flex max-w-full items-center gap-3 md:gap-4 group"
          >
            <Mail className="h-5 w-5 md:h-6 md:w-6 shrink-0 text-[color:var(--accent-1)]" />
            <span className="text-display min-w-0 whitespace-nowrap text-[clamp(1rem,4.4vw,3rem)] leading-tight underline decoration-transparent underline-offset-8 group-hover:decoration-[color:var(--accent-1)] transition-all">
              mahisyed077@gmail.com
            </span>
            <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-12 flex flex-wrap gap-4 text-mono">
            <Link href="https://linkedin.com/in/syedmahee" label="LinkedIn" icon={Linkedin} />
            <Link href="https://github.com/syedfazlulhaquemahee" label="GitHub" icon={Github} />
            <Link href="https://skairova.com" label="Skairova.com" icon={Globe} />
            <Link href="/Syed_Mahee_Resume.pdf" label="Résumé (PDF)" icon={FileDown} download />
          </div>
        </Reveal>
      </div>

      {/* pb-20 on phones keeps the copyright clear of the fixed SideDock, which
          sits bottom-left and is ~60px tall there. Desktop needs far less. */}
      <footer className="mx-auto max-w-6xl px-6 md:px-8 mt-20 md:mt-24 pt-8 pb-20 md:pb-10 hairline-t flex flex-wrap items-center justify-between gap-4 text-mono text-[color:var(--ink-dim)]">
        <span>© 2026 · SYED MAHEE</span>
      </footer>
    </section>
  );
}

function Link({
  href,
  label,
  download,
  icon: Icon,
}: {
  href: string;
  label: string;
  download?: boolean;
  icon: LucideIcon;
}) {
  return (
    <a
      href={href}
      target={download ? undefined : "_blank"}
      rel="noreferrer"
      download={download}
      className="group inline-flex items-center gap-2.5 rounded-full border border-[color:var(--line)] px-4 py-2 hover:border-[color:var(--accent-1)] hover:text-[color:var(--accent-1)] transition-colors"
    >
      <Icon className="h-4 w-4 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
      <span>{label}</span>
      <span className="transition-transform group-hover:translate-x-0.5">→</span>
    </a>
  );
}
