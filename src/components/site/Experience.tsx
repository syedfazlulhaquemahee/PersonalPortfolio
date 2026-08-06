import { Reveal } from "./Reveal";
import { kb } from "@/data/knowledge-base";
import { CircuitLines } from "./Decor";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

const LINKS: Record<string, string | undefined> = {
  Skairova: "https://www.skairova.com",
  "Adelphi University": "https://www.adelphi.edu/fcpe/",
  "Bridges to Adelphi": "https://www.adelphi.edu/bridges/",
  "Clarion Hotel": "https://www.choicehotels.com/clarion",
};

export function Experience() {
  return (
    <section id="work" className="relative py-24 md:py-36 hairline-t overflow-hidden">
      <CircuitLines className="absolute right-0 top-16 h-72 w-72 opacity-40 hidden md:block" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <div className="text-mono">EXPERIENCE</div>
          <h2 className="text-display mt-4 text-4xl md:text-6xl">Work history.</h2>
        </Reveal>

        <ScrollStack className="mt-14">
          {kb.experience.map((e, i) => (
            <ScrollStackItem key={e.company}>
              <Card
                role={e.role}
                company={e.company}
                dates={e.dates}
                location={e.location}
                details={e.details}
                href={LINKS[e.company]}
                accent={ACCENTS[i % ACCENTS.length]}
              />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

const ACCENTS = ["#C8FF5E", "#7C5CFF", "#FF5EA0", "#5EC8FF"];

function Card({
  role,
  company,
  dates,
  location,
  details,
  href,
  accent,
}: {
  role: string;
  company: string;
  dates: string;
  location: string;
  details: readonly string[];
  href?: string;
  accent: string;
}) {
  return (
    <div
      className="group relative isolate overflow-hidden rounded-[28px] border border-[color:var(--line)] p-6 md:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] transition-colors duration-500 [clip-path:inset(0_round_28px)] [-webkit-mask-image:-webkit-radial-gradient(white,black)]"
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
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      <div className="relative z-10 flex items-baseline justify-between gap-4">
        <div className="text-mono" style={{ color: accent }}>
          {dates}
        </div>
      </div>

      <h3 className="text-display relative z-10 mt-4 text-2xl md:text-4xl leading-[1.15]">
        {role}{" "}
        <span className="text-[color:var(--ink-soft)] font-normal">
          @{" "}
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="no-underline transition-colors hover:text-[color:var(--ink)]"
            >
              {company}
            </a>
          ) : (
            company
          )}
        </span>
      </h3>
      <div className="relative z-10 text-sm text-[color:var(--ink-dim)] mt-2">{location}</div>

      <ul className="relative z-10 mt-6 space-y-3 text-[color:var(--ink-soft)] measure">
        {details.map((d, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-2 h-1 w-3 shrink-0" style={{ background: accent }} />
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
