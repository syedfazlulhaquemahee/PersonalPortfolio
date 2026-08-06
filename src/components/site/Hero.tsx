import { ArrowUpRight, MapPin } from "lucide-react";
import { Reveal, TextReveal } from "./Reveal";
import { CodeWindow } from "./Decor";
import CountUp from "./CountUp";
import Magnet from "./Magnet";

export function Hero() {
  return (
    <section id="top" className="relative pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 md:px-8">
        <Reveal variant="blur">
          <div className="flex items-center gap-3 text-mono pr-24 sm:pr-28 md:pr-0">
            <span
              className="inline-block h-2 w-2 rounded-full animate-pulse shrink-0"
              style={{ background: "var(--accent-1)", boxShadow: "0 0 10px var(--accent-1)" }}
            />
            AVAILABLE FOR FULL-TIME ROLES · MAY 2026
          </div>
        </Reveal>

        <h1 className="text-display mt-6 max-w-5xl pb-3 text-[clamp(2.7rem,9.2vw,6.85rem)] break-words">
          <TextReveal as="span" delay={120}>
            Software that
          </TextReveal>
          <br className="hidden md:block" />
          <TextReveal
            as="span"
            className="text-gradient text-gradient-animated tracking-[-0.035em]"
            delay={520}
          >
            makes decisions
          </TextReveal>
          <TextReveal as="span" delay={900}>
            easier.
          </TextReveal>
        </h1>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
          <div>
            <Reveal delay={1000} variant="blur">
              <p className="mt-6 max-w-2xl text-[1rem] leading-[1.75] text-[color:var(--ink-soft)] md:text-lg">
                I'm <span className="text-[color:var(--ink)]">Syed Mahee</span> — a full-stack
                engineer at{" "}
                <a
                  href="https://skairova.com"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[color:var(--accent-1)] underline-offset-4 hover:text-[color:var(--ink)]"
                >
                  Skairova
                </a>
                , an AI-powered flight booking platform. I build products end-to-end: from
                architecture and APIs to interfaces users actually enjoy.
              </p>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnet padding={70} magnetStrength={4}>
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--primary-foreground)] transition-transform hover:-translate-y-0.5"
                    style={{ background: "var(--accent-1)" }}
                  >
                    See the work
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnet>
                <Magnet padding={70} magnetStrength={5}>
                  <a
                    href="/Syed_Mahee_Resume.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] glass hover:bg-white/5 transition-colors"
                  >
                    Download résumé
                  </a>
                </Magnet>
                <a
                  href="mailto:mahisyed077@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--ink-soft)] hover:text-[color:var(--ink)] transition-colors"
                >
                  mahisyed077@gmail.com
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={620} variant="scale" className="hidden lg:block">
            <CodeWindow className="w-[366px] xl:w-[420px]" />
          </Reveal>
        </div>

        <Reveal delay={380}>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 hairline-t pt-7">
            <Stat to={25} prefix="$" suffix="K" v="Angel raised for Skairova" />
            <Stat to={15000} separator="," suffix="+" v="SKUs on Warehouse OS" />
            <Stat to={290} suffix="-room" v="Hotel PMS at Clarion" />
            <Stat to={1000} separator="," suffix="+" v="Faculty supported @ Adelphi" />
          </div>
        </Reveal>

        <Reveal delay={480}>
          <div className="mt-8 flex items-center gap-2 text-mono">
            <MapPin className="h-3.5 w-3.5" />
            QUEENS, NY · 40.7282°N 73.7949°W
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({
  to,
  v,
  prefix = "",
  suffix = "",
  separator = "",
}: {
  to: number;
  v: string;
  prefix?: string;
  suffix?: string;
  separator?: string;
}) {
  return (
    <div>
      <div className="text-display text-3xl md:text-4xl text-[color:var(--ink)]">
        {prefix}
        <CountUp to={to} separator={separator} />
        {suffix}
      </div>
      <div className="mt-1 text-sm text-[color:var(--ink-soft)]">{v}</div>
    </div>
  );
}
