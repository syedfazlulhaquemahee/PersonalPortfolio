import { Reveal } from "./Reveal";
import { kb } from "@/data/knowledge-base";
import { OrbitRings } from "./Decor";
import ScrollVelocity from "./ScrollVelocity";
import SpotlightCard from "./SpotlightCard";
import ScrollFloat from "./ScrollFloat";

export function Skills() {
  const entries = Object.entries(kb.skills) as [string, readonly string[]][];
  const marquee = entries.flatMap(([, list]) => list);
  const mid = Math.ceil(marquee.length / 2);
  const rowA = marquee.slice(0, mid).join(" • ");
  const rowB = marquee.slice(mid).join(" • ");

  return (
    <section id="skills" className="relative py-24 md:py-36 hairline-t overflow-hidden">
      <OrbitRings className="absolute -left-40 -top-20 h-[540px] w-[540px] opacity-30 hidden md:block" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <Reveal>
          <div className="text-mono">STACK</div>
          <ScrollFloat containerClassName="mt-4" textClassName="text-display text-4xl md:text-6xl">
            Tools I reach for.
          </ScrollFloat>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {entries.map(([category, list], i) => (
            <Reveal key={category} delay={i * 90} variant="scale">
              <SpotlightCard
                spotlightColor={i % 2 ? "rgba(124, 92, 255, 0.16)" : "rgba(200, 255, 94, 0.12)"}
                className="glass h-full rounded-2xl p-6"
              >
                <div className="text-mono">{category}</div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {list.map((s) => (
                    <span
                      key={s}
                      className="rounded-full px-3 py-1.5 text-sm text-[color:var(--ink)] border border-[color:var(--line)] hover:border-[color:var(--accent-1)] hover:text-[color:var(--accent-1)] transition-colors"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Scroll velocity marquee */}
      <div className="mt-20 hairline-t hairline-b py-6">
        <ScrollVelocity
          texts={[rowA, rowB]}
          velocity={60}
          numCopies={8}
          className="text-display text-[color:var(--ink-dim)]"
          parallaxClassName="py-1"
          scrollerClassName="text-xl md:text-3xl md:leading-[1.1]"
        />
      </div>
    </section>
  );
}
