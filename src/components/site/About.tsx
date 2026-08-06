import { Reveal } from "./Reveal";
import { DottedGlobe, CornerBracket } from "./Decor";

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-36 overflow-hidden">
      <DottedGlobe className="absolute -left-24 top-1/2 -translate-y-1/2 h-[420px] w-[420px] opacity-40 hidden md:block" />
      <CornerBracket className="absolute right-8 top-8 h-16 w-16 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-8 grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4" variant="slide-left">
          <div className="text-mono">ABOUT</div>
          <h2 className="text-display mt-4 text-4xl md:text-5xl">
            Engineer, <br /> operator, <br /> founder.
          </h2>
        </Reveal>

        <Reveal
          delay={150}
          variant="slide-right"
          className="md:col-span-8 space-y-6 text-[color:var(--ink-soft)] text-lg leading-relaxed"
        >
          <p>
            I graduated with a BSc in Computer Science (Software Engineering) from{" "}
            <span className="text-[color:var(--ink)]">Adelphi University</span> in May 2026, and
            I've spent the last few years shipping real software — a funded startup, an operations
            platform used across 100+ retail stores, a university AI chatbot, and daily systems
            support for a 290-room hotel.
          </p>
          <p>
            I like taking things from a blank editor to a live product. Architecture, backend,
            frontend, CI/CD, deployment — I want the whole loop. And I care more about how a user
            feels using something than how clever the internals look.
          </p>
          <p>
            Right now I'm sharpening system design, distributed systems, and scale — because the
            products I want to build over the next few years should reach millions of people.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
