import { ArrowUpRight } from "lucide-react";

/**
 * Sample section rendered in the new sectional-chart design system.
 * Demonstrates: 12-col grid, 7/5 asymmetric split, hairlines, tick row,
 * Bricolage display, Satoshi body, Martian Mono labels, single magenta accent.
 */
export function SampleSection() {
  return (
    <section className="relative w-full">
      {/* Section header strip */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 pt-10">
        <div className="hairline-b flex items-end justify-between pb-3">
          <div className="flex items-center gap-6">
            <span className="text-label">Sect · 01 / A</span>
            <span className="text-label">N 40°49'12" · W 073°07'08"</span>
          </div>
          <span className="text-label">Ronkonkoma · KISP</span>
        </div>
      </div>

      {/* Body: 7 / 5 split */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 pt-16 md:pt-24 pb-32 md:pb-40">
        <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
          {/* LEFT — text (7 cols) */}
          <div className="col-span-12 lg:col-span-7">
            <p className="text-label reveal">Charted 2026 · Rev. 03</p>

            <h1
              className="text-display reveal mt-6"
              style={{
                fontSize: "clamp(40px, 8vw, 96px)",
                animationDelay: "60ms",
              }}
            >
              Navigation for<br />
              <span className="text-airspace">built systems.</span>
            </h1>

            <p
              className="reveal mt-8 measure text-[17px] leading-[1.65] text-ink"
              style={{ animationDelay: "120ms" }}
            >
              Syed Mahee — software engineer routing flight bookings, warehouse
              operations, and hotel property management. This site is a chart,
              not a poster: each section is a waypoint on a plan filed a long
              time ago.
            </p>

            <div
              className="reveal mt-10 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "180ms" }}
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-[2px] bg-airspace px-5 py-3 text-[13px] font-medium tracking-wide text-white transition-colors"
                style={{ transitionDuration: "var(--dur-fast)", transitionTimingFunction: "var(--ease-out)" }}
              >
                <span>File flight plan</span>
                <ArrowUpRight className="size-4 transition-transform" />
              </a>
              <a
                href="/Syed_Mahee_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-[2px] border border-ink/20 px-5 py-3 text-[13px] font-medium text-ink hover:border-airspace"
                style={{ transitionDuration: "var(--dur-fast)", transitionTimingFunction: "var(--ease-out)" }}
              >
                Download strip
              </a>
            </div>

            {/* Chart-style stat strip with tick baseline */}
            <dl
              className="reveal mt-16 grid grid-cols-3 gap-6 tick-row pb-3"
              style={{ animationDelay: "240ms" }}
            >
              {[
                ["ALT", "6·2 yr"],
                ["HDG", "ENG · FDR"],
                ["FUEL", "3 shipped"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-label">{k}</dt>
                  <dd className="mt-1 font-display text-[28px] leading-none tracking-[-0.02em]">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* RIGHT — artifact (5 cols): flight-plan strip */}
          <aside
            className="col-span-12 lg:col-span-5 mt-16 lg:mt-2 reveal"
            style={{ animationDelay: "300ms" }}
          >
            <div className="panel p-6 md:p-8">
              <div className="flex items-center justify-between hairline-b pb-3">
                <span className="text-label">Flight strip · SM-001</span>
                <span className="text-label text-airspace">ACTIVE</span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-y-5 gap-x-8">
                <Row k="CALL" v="MAHEE" />
                <Row k="TYPE" v="ENG/FS" />
                <Row k="DEP" v="KISP" />
                <Row k="ARR" v="—" />
                <Row k="ROUTE" v="SKAI · WHSE · ADEL" />
                <Row k="ETE" v="ONGOING" />
              </div>

              <div className="mt-8 hairline-t pt-6">
                <p className="text-label">Remarks</p>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink">
                  Software Engineer / Skairova — AI-native flight booking.
                  Building navigation software for operators who move real things.
                </p>
              </div>

              {/* mini scale bar */}
              <div className="mt-8 flex items-center gap-3">
                <span className="text-label">0</span>
                <div className="relative h-[6px] flex-1 border border-ink/30">
                  <div className="absolute left-0 top-0 h-full w-1/3 bg-ink" />
                </div>
                <span className="text-label">10 nm</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Section footer strip */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 pb-10">
        <div className="hairline-t flex items-center justify-between pt-3">
          <span className="text-label">End sect · 01 / A</span>
          <span className="text-label">Next · About · 02 / A →</span>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-label">{k}</div>
      <div className="mt-1 font-mono text-[13px] tracking-wide text-ink">{v}</div>
    </div>
  );
}
