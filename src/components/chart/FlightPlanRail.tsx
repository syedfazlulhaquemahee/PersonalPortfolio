import { WAYPOINTS } from "@/data/waypoints";

type Props = {
  activeIndex: number;
  progress: number; // 0..1
};

/**
 * Signature element: vertical flight-plan rail on desktop (left edge),
 * horizontal strip pinned to bottom on mobile. Chart-style waypoint
 * markers with a hairline route line and live scroll-progress readout.
 */
export function FlightPlanRail({ activeIndex, progress }: Props) {
  const pct = Math.round(progress * 100).toString().padStart(2, "0");

  return (
    <>
      {/* Desktop rail — fixed left */}
      <nav
        aria-label="Flight plan"
        className="hidden md:flex fixed left-0 top-0 z-40 h-[100dvh] w-[132px] flex-col justify-between px-4 py-6 pointer-events-none"
      >
        <div className="text-label pointer-events-auto">FLT PLAN · SM-001</div>

        <ol className="relative flex-1 mx-4 mt-8 mb-8 pointer-events-auto">
          {/* route line */}
          <span
            aria-hidden
            className="absolute left-[6px] top-2 bottom-2 w-px bg-ink/25"
          />
          {/* progress overlay */}
          <span
            aria-hidden
            className="absolute left-[6px] top-2 w-px bg-airspace transition-[height]"
            style={{
              height: `calc(${progress * 100}% - 4px)`,
              transitionDuration: "var(--dur-base)",
              transitionTimingFunction: "var(--ease-out)",
            }}
          />
          {WAYPOINTS.map((wp, i) => {
            const state =
              i === activeIndex ? "active" : i < activeIndex ? "passed" : "upcoming";
            return (
              <li
                key={wp.id}
                className="relative flex items-center gap-3"
                style={{
                  height: `${100 / WAYPOINTS.length}%`,
                }}
              >
                <a
                  href={`#${wp.id}`}
                  aria-current={state === "active" ? "true" : undefined}
                  className="group flex items-center gap-3 focus-visible:outline-none"
                >
                  <Marker state={state} />
                  <span
                    className="font-mono text-[11px] tracking-[0.14em]"
                    style={{
                      color:
                        state === "active"
                          ? "var(--airspace)"
                          : state === "passed"
                          ? "var(--ink)"
                          : "var(--ink-soft)",
                    }}
                  >
                    {wp.fix}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>

        <div className="pointer-events-auto flex flex-col gap-1">
          <span className="text-label">Progress</span>
          <span className="font-mono text-[13px] tracking-[0.12em] text-ink">
            {pct}%
          </span>
        </div>
      </nav>

      {/* Mobile strip — fixed bottom */}
      <nav
        aria-label="Flight plan"
        className="md:hidden fixed left-0 right-0 bottom-0 z-40 border-t border-ink/15 bg-[color:var(--chart-paper)]/95 backdrop-blur-sm"
        style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 6px)" }}
      >
        <div className="flex items-center justify-between px-4 pt-2">
          <span className="text-label">FLT · SM-001</span>
          <span className="font-mono text-[11px] tracking-[0.12em] text-ink">
            {pct}%
          </span>
        </div>
        <div className="relative mt-2 mx-4 pb-3">
          <span
            aria-hidden
            className="absolute left-1 right-1 top-[9px] h-px bg-ink/25"
          />
          <span
            aria-hidden
            className="absolute left-1 top-[9px] h-px bg-airspace transition-[width]"
            style={{
              width: `calc(${progress * 100}% - 4px)`,
              transitionDuration: "var(--dur-base)",
              transitionTimingFunction: "var(--ease-out)",
            }}
          />
          <ol className="relative flex justify-between">
            {WAYPOINTS.map((wp, i) => {
              const state =
                i === activeIndex ? "active" : i < activeIndex ? "passed" : "upcoming";
              return (
                <li key={wp.id} className="flex flex-col items-center gap-1">
                  <a
                    href={`#${wp.id}`}
                    aria-current={state === "active" ? "true" : undefined}
                    className="flex flex-col items-center focus-visible:outline-none"
                  >
                    <Marker state={state} />
                    <span
                      className="mt-1 font-mono text-[9px] tracking-[0.1em]"
                      style={{
                        color:
                          state === "active"
                            ? "var(--airspace)"
                            : state === "passed"
                            ? "var(--ink)"
                            : "var(--ink-soft)",
                      }}
                    >
                      {wp.fix}
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
    </>
  );
}

function Marker({ state }: { state: "active" | "passed" | "upcoming" }) {
  if (state === "active") {
    return (
      <span
        aria-hidden
        className="relative inline-block h-3 w-3"
      >
        <span className="absolute inset-0 rounded-full bg-airspace" />
        <span
          className="absolute -right-1 top-1/2 -translate-y-1/2 h-0 w-0"
          style={{
            borderTop: "4px solid transparent",
            borderBottom: "4px solid transparent",
            borderLeft: "5px solid var(--airspace)",
          }}
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="inline-block h-2.5 w-2.5 rounded-full border"
      style={{
        borderColor: state === "passed" ? "var(--ink)" : "var(--ink-soft)",
        background: state === "passed" ? "var(--ink)" : "transparent",
      }}
    />
  );
}
