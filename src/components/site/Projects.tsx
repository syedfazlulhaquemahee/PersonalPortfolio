import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { kb } from "@/data/knowledge-base";
import { WavyDivider } from "./Decor";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import SpotlightCard from "./SpotlightCard";
import ScrollFloat from "./ScrollFloat";

const LINKS: Record<string, string | undefined> = {
  Skairova: "https://skairova.com",
  "Warehouse OS": "https://warehouse-operating-system-prototyp.vercel.app/",
};

const ACCENTS = ["#C8FF5E", "#7C5CFF", "#FF5EA0"];

type Rgba = `rgba(${number}, ${number}, ${number}, ${number})`;
const SPOTLIGHTS: Rgba[] = [
  "rgba(200, 255, 94, 0.12)",
  "rgba(124, 92, 255, 0.16)",
  "rgba(255, 94, 160, 0.14)",
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-36 hairline-t overflow-hidden">
      <WavyDivider className="absolute inset-x-0 top-8 h-20 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <div className="text-mono">PROJECTS</div>
          <ScrollFloat containerClassName="mt-4" textClassName="text-display text-4xl md:text-6xl">
            Selected work.
          </ScrollFloat>
        </Reveal>

        <ScrollStack className="mt-14">
          {kb.projects.map((p, i) => (
            <ScrollStackItem key={p.name}>
              <Card
                name={p.name}
                description={p.description}
                tech={[...p.tech]}
                highlights={[...p.highlights]}
                href={LINKS[p.name]}
                accent={ACCENTS[i % ACCENTS.length]}
                spotlight={SPOTLIGHTS[i % SPOTLIGHTS.length]}
              />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

function Card({
  name,
  description,
  tech,
  highlights,
  href,
  accent,
  spotlight,
}: {
  name: string;
  description: string;
  tech: string[];
  highlights: string[];
  href?: string;
  accent: string;
  spotlight: Rgba;
}) {
  const inner = (
    <SpotlightCard
      spotlightColor={spotlight}
      className="group isolate overflow-hidden rounded-[28px] border border-[color:var(--line)] p-6 md:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] transition-colors duration-500 hover:border-[color:var(--accent-1)]/40 [clip-path:inset(0_round_28px)] [-webkit-mask-image:-webkit-radial-gradient(white,black)]"
      style={{
        background: "linear-gradient(160deg, #14141a 0%, var(--bg-2) 45%, #0c0c11 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] [clip-path:inset(0_round_28px)]">
        <div
          className="absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl opacity-25 transition-opacity duration-500 group-hover:opacity-50"
          style={{ background: accent }}
        />
      </div>

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <div className="text-mono">PROJECT</div>
          <h3 className="text-display text-3xl md:text-5xl mt-3">{name}</h3>
        </div>
        {href && (
          <div className="shrink-0 grid place-items-center h-11 w-11 rounded-full border border-[color:var(--line)] transition-all duration-300 group-hover:rotate-45 group-hover:border-[color:var(--ink)]">
            <ArrowUpRight className="h-4 w-4" />
          </div>
        )}
      </div>

      <p className="relative z-10 mt-4 text-[color:var(--ink-soft)] max-w-2xl">{description}</p>

      {highlights.length > 0 && (
        <ul className="relative z-10 mt-6 space-y-2 text-sm text-[color:var(--ink-soft)]">
          {highlights.map((h, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2 h-1 w-2.5 shrink-0" style={{ background: accent }} />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="relative z-10 mt-6 flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs text-[color:var(--ink-soft)]"
          >
            {t}
          </span>
        ))}
      </div>
    </SpotlightCard>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}
