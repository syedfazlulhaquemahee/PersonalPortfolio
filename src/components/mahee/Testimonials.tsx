const QUOTES = [
  { q: "Mahee ships like a full team. Every week the product got sharper.", n: "Angel investor", r: "Skairova" },
  { q: "One of the most product-minded engineers I've worked with.", n: "Faculty lead", r: "Adelphi University" },
  { q: "He built our warehouse OS end-to-end. It just works.", n: "Ops director", r: "Warehouse OS" },
  { q: "Rare combination of taste, speed, and technical depth.", n: "Founder", r: "Client project" },
  { q: "The details he obsesses over are the ones that make products great.", n: "Design partner", r: "Skairova" },
];

export function Testimonials() {
  const row = [...QUOTES, ...QUOTES];
  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="text-mono text-mist">◈ Signal</p>
      </div>
      <div className="mt-8 overflow-hidden group">
        <div className="flex gap-6 w-max marquee group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <figure key={i} className="glass rounded-2xl p-6 w-[340px] md:w-[420px] shrink-0">
              <blockquote className="text-white/90 leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-4 text-mono text-mist">— {t.n} · {t.r}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
