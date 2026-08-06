import { useId, useState } from "react";
import { Reveal } from "./Reveal";
import { kb } from "@/data/knowledge-base";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import SpotlightCard from "./SpotlightCard";
import ScrollFloat from "./ScrollFloat";

const LINKS: Record<string, string | undefined> = {
  Skairova: "https://www.skairova.com",
  "Adelphi University": "https://www.adelphi.edu/fcpe/",
  "Bridges to Adelphi": "https://www.adelphi.edu/bridges/",
  "Clarion Hotel": "https://www.choicehotels.com/clarion",
};

export function Experience() {
  return (
    <section id="work" className="relative py-24 md:py-36 hairline-t overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        {/* Two columns at every breakpoint — the illustration always sits beside
            the heading, never stacked beneath it. It shrinks on phones instead. */}
        <div className="grid grid-cols-[1fr_auto] items-center gap-4 sm:gap-6 md:gap-12">
          <Reveal>
            <div className="text-mono">EXPERIENCE</div>
            <ScrollFloat
              containerClassName="mt-4"
              textClassName="text-display text-4xl md:text-6xl"
            >
              Work history.
            </ScrollFloat>
          </Reveal>

          {/* Line-art illustration, traced from the EPS source in Illustration/work/.
              Its fills carry --illu-ink / --illu-bg with the theme tokens as
              fallbacks, so it needs no filter — it is already drawn in palette
              colours. Square (1:1); the declared aspect prevents layout shift. */}
          <Reveal delay={160} variant="scale" className="justify-self-end">
            <img
              src="/work-illustration.svg"
              alt=""
              aria-hidden="true"
              width={2500}
              height={2500}
              loading="lazy"
              decoding="async"
              className="aspect-square w-24 shrink-0 opacity-85 sm:w-32 md:w-48 lg:w-72"
            />
          </Reveal>
        </div>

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
                spotlight={SPOTLIGHTS[i % SPOTLIGHTS.length]}
              />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

const ACCENTS = ["#C8FF5E", "#7C5CFF", "#FF5EA0", "#5EC8FF"];

/* Spotlight tint per card, matching ACCENTS. Typed to SpotlightCard's
   template-literal prop, which only accepts rgba(). */
type Rgba = `rgba(${number}, ${number}, ${number}, ${number})`;
const SPOTLIGHTS: Rgba[] = [
  "rgba(200, 255, 94, 0.12)",
  "rgba(124, 92, 255, 0.16)",
  "rgba(255, 94, 160, 0.14)",
  "rgba(94, 200, 255, 0.14)",
];

function Card({
  role,
  company,
  dates,
  location,
  details,
  href,
  accent,
  spotlight,
}: {
  role: string;
  company: string;
  dates: string;
  location: string;
  details: readonly string[];
  href?: string;
  accent: string;
  spotlight: Rgba;
}) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();

  return (
    <SpotlightCard
      spotlightColor={spotlight}
      className="group isolate overflow-hidden rounded-[28px] border border-[color:var(--line)] p-6 md:p-10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] transition-colors duration-500 [clip-path:inset(0_round_28px)] [-webkit-mask-image:-webkit-radial-gradient(white,black)]"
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

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="text-mono" style={{ color: accent }}>
          {dates}
        </div>

        {/* Phone only: the plus rotates 45° into an × while the details open. */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Hide" : "Show"} details for ${role} at ${company}`}
          className="-mt-1.5 grid size-9 shrink-0 place-items-center rounded-full border border-[color:var(--line)] transition-colors active:bg-white/5 md:hidden"
        >
          <span
            className={`relative block size-3.5 transition-transform duration-300 ease-out ${
              open ? "rotate-45" : "rotate-0"
            }`}
          >
            <span
              className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full"
              style={{ background: accent }}
            />
            <span
              className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 rounded-full"
              style={{ background: accent }}
            />
          </span>
        </button>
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

      {/* At md+ the grid row is pinned to 1fr and the toggle above is hidden, so the
          list is always open there — no JS media query, so SSR and hydration agree. */}
      <div
        id={detailsId}
        className={`relative z-10 grid transition-[grid-template-rows] duration-300 ease-out md:grid-rows-[1fr] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="mt-6 space-y-3 text-[color:var(--ink-soft)] measure">
            {details.map((d, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-1 w-3 shrink-0" style={{ background: accent }} />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SpotlightCard>
  );
}
