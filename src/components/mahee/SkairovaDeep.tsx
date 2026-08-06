import { motion } from "framer-motion";
import { Plane, Search, Sparkles, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const QUERIES = [
  "JFK → LAX next Friday under $300",
  "Anywhere warm from NYC, direct, next weekend",
  "Cheapest business to Tokyo before December",
];

export function SkairovaDeep() {
  const [q, setQ] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setQ((v) => (v + 1) % QUERIES.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="skairova" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-16 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-mono text-mist">◈ Flagship exhibit</p>
            <h2 className="text-display mt-4 text-4xl md:text-6xl">
              Skairova.<br /><span className="text-gradient">Booking, reinvented.</span>
            </h2>
            <p className="mt-6 text-mist leading-relaxed">
              Natural-language flight search that turns messy human intent into a real, bookable itinerary — priced, ranked, and one tap from checkout.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { i: <Sparkles className="size-4" />, t: "AI-native", d: "LLM understands intent, budget, dates, preferences." },
                { i: <Zap className="size-4" />, t: "Sub-second", d: "Edge-cached fares from 400+ carriers." },
                { i: <Plane className="size-4" />, t: "End-to-end", d: "Search → book → manage in one flow." },
              ].map((f) => (
                <div key={f.t} className="glass rounded-2xl p-4 flex items-start gap-3">
                  <div className="mt-0.5 size-8 rounded-lg flex items-center justify-center"
                    style={{ background: "linear-gradient(120deg,#5b8cff,#8a63ff)" }}>{f.i}</div>
                  <div>
                    <div className="font-medium">{f.t}</div>
                    <div className="text-sm text-mist">{f.d}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { k: "$25K", v: "Angel raised" },
                { k: "400+", v: "Carriers" },
                { k: "<800ms", v: "P95 search" },
              ].map((s) => (
                <div key={s.k} className="glass rounded-2xl p-4 text-center">
                  <div className="text-display text-2xl text-white">{s.k}</div>
                  <div className="text-mono text-mist mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] md:aspect-[16/11] rounded-3xl overflow-hidden glass glow-ring">
              <div className="absolute inset-0"
                style={{ background: "radial-gradient(circle at 30% 20%, rgba(91,140,255,0.35), transparent 60%), radial-gradient(circle at 80% 90%, rgba(138,99,255,0.25), transparent 60%)" }} />

              {/* dashboard */}
              <div className="absolute inset-4 md:inset-8 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl flex flex-col overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                  <div className="text-mono text-mist">skairova.com</div>
                  <div className="flex gap-1.5"><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /><span className="size-2 rounded-full bg-white/20" /></div>
                </div>

                {/* AI search bar */}
                <div className="p-4">
                  <div className="glass rounded-xl px-4 py-3 flex items-center gap-3">
                    <Search className="size-4 text-mist" />
                    <motion.span
                      key={q}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="text-white/90 flex-1 truncate"
                    >
                      {QUERIES[q]}
                    </motion.span>
                    <span className="text-xs px-3 py-1.5 rounded-full text-white"
                      style={{ background: "linear-gradient(120deg,#5b8cff,#8a63ff)" }}>Ask</span>
                  </div>
                </div>

                {/* results */}
                <div className="px-4 pb-4 grid grid-cols-3 gap-2 flex-1">
                  {[0,1,2].map((k) => (
                    <motion.div key={k}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + k * 0.1, duration: 0.5 }}
                      className="glass rounded-xl p-3 text-xs flex flex-col justify-between">
                      <div>
                        <div className="text-white text-lg font-semibold">${268 + k * 14}</div>
                        <div className="text-mist mt-1">JFK → LAX · {k === 0 ? "Nonstop" : `${k} stop`} · 6h {12 + k}m</div>
                      </div>
                      <div className="mt-3 h-1 rounded-full bg-white/10">
                        <motion.div className="h-1 rounded-full"
                          style={{ background: "linear-gradient(90deg,#5b8cff,#8a63ff)" }}
                          initial={{ width: 0 }} animate={{ width: `${40 + k * 20}%` }}
                          transition={{ delay: 0.4 + k * 0.1, duration: 0.8 }} />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* KPI row */}
                <div className="px-4 pb-4 grid grid-cols-3 gap-2">
                  {[
                    { k: "12.4k", v: "MAU" },
                    { k: "$41", v: "Avg savings" },
                    { k: "4.8★", v: "Rating" },
                  ].map((k) => (
                    <div key={k.k} className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-center">
                      <div className="text-white font-semibold">{k.k}</div>
                      <div className="text-mono text-mist text-[10px] mt-0.5">{k.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
