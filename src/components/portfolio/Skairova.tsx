import { motion } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { SectionLabel, Reveal, MagneticButton } from "./shared";

export function Skairova() {
  return (
    <section id="skairova" className="relative py-32 lg:py-44 px-6 lg:px-10 overflow-hidden">
      {/* ambient glow */}
      <div className="absolute top-1/3 -left-40 size-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-40 size-[500px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        <SectionLabel index="03" label="Featured Case Study" />

        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3 text-mono text-primary">
                <Sparkles className="size-3" /> Skairova · 2025
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 text-display text-6xl md:text-8xl lg:text-[10rem] leading-[0.88]">
                Book a flight by <em className="text-primary">talking</em>.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Flight search is still stuck in dropdowns and filters. Skairova turns plain English
                — "cheapest red-eye to LA next Friday under $300" — into real itineraries you can
                actually book.
              </p>
              <div className="mt-8">
                <MagneticButton href="https://skairova.com">Visit skairova.com</MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mock product frame */}
        <Reveal delay={0.3}>
          <div className="mt-20 relative">
            <div className="hairline rounded-2xl bg-surface overflow-hidden shadow-2xl">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-hairline bg-surface-elevated">
                <span className="size-2.5 rounded-full bg-red-500/60" />
                <span className="size-2.5 rounded-full bg-yellow-500/60" />
                <span className="size-2.5 rounded-full bg-green-500/60" />
                <span className="ml-4 text-mono text-muted-foreground">skairova.com</span>
              </div>
              <div className="p-8 md:p-14 grid md:grid-cols-12 gap-8">
                <div className="md:col-span-7">
                  <div className="text-mono text-muted-foreground">Ask Skairova</div>
                  <div className="mt-3 text-2xl md:text-4xl text-foreground/90 text-display leading-tight">
                    <span className="text-primary">›</span> Find me a one-way ticket from JFK to
                    Dhaka next month, window seat, under $900.
                  </div>
                  <div className="mt-8 space-y-3">
                    {[
                      { air: "Qatar Airways", route: "JFK → DOH → DAC", price: "$842", time: "21h 30m" },
                      { air: "Turkish Airlines", route: "JFK → IST → DAC", price: "$868", time: "23h 10m" },
                      { air: "Emirates", route: "JFK → DXB → DAC", price: "$891", time: "22h 05m" },
                    ].map((f, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="hairline rounded-lg p-4 flex items-center justify-between bg-background/40 hover:border-primary/40 transition-colors"
                      >
                        <div>
                          <div className="text-foreground">{f.air}</div>
                          <div className="text-mono text-muted-foreground mt-1">
                            {f.route} · {f.time}
                          </div>
                        </div>
                        <div className="text-primary text-lg">{f.price}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-5 space-y-6">
                  {[
                    { k: "Funding", v: "$25K angel" },
                    { k: "APIs integrated", v: "5+ travel & payment" },
                    { k: "Role", v: "Software Engineer" },
                    { k: "Stack", v: "Next.js · Node · LLMs · Postgres" },
                  ].map((s) => (
                    <div key={s.k} className="border-l-2 border-primary/40 pl-4">
                      <div className="text-mono text-muted-foreground">{s.k}</div>
                      <div className="mt-1 text-foreground">{s.v}</div>
                    </div>
                  ))}
                  <a
                    href="https://skairova.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:gap-3 transition-all"
                  >
                    Live product <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
