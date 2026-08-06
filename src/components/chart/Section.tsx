import type { ReactNode } from "react";
import type { Waypoint } from "@/data/waypoints";

type Props = {
  wp: Waypoint;
  index: number;
  eyebrow?: string;
  children: ReactNode;
};

/**
 * Shared shell for every waypoint section. Renders quiet chart chrome
 * (fix code, coord, footer strip). Body layout is per-section — each
 * section decides its own grid.
 */
export function Section({ wp, index, eyebrow, children }: Props) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <section
      id={wp.id}
      aria-labelledby={`${wp.id}-title`}
      className="relative w-full scroll-mt-24 min-h-[100dvh] flex flex-col justify-center"
    >
      <div className="w-full mx-auto max-w-[1440px] px-6 md:pl-[168px] md:pr-10 pt-20 md:pt-16 pb-24 md:pb-20">
        <div className="hairline-b flex items-end justify-between pb-3 gap-4 flex-wrap">
          <div className="flex items-center gap-4 md:gap-6 flex-wrap">
            <span className="text-label">
              Sect · {num} / A · <span className="text-airspace">{wp.fix}</span>
            </span>
            <span className="text-label hidden sm:inline">{wp.coordLabel}</span>
          </div>
          <span className="text-label">
            {eyebrow ?? wp.name}
          </span>
        </div>

        <div className="pt-10 md:pt-16">{children}</div>

        <div className="hairline-t mt-16 pt-3 flex items-center justify-between">
          <span className="text-label">End sect · {num} / A</span>
          <span className="text-label">
            {index < 7 ? "Next fix →" : "End of plan · EOF"}
          </span>
        </div>
      </div>
    </section>
  );
}

/** Little utility rows used across sections. */
export function LabelRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-4 py-2 hairline-b">
      <span className="text-label pt-0.5">{k}</span>
      <span className="font-mono text-[13px] tracking-wide text-ink">{v}</span>
    </div>
  );
}

export function BlockHeading({ label, title }: { label: string; title: string }) {
  return (
    <div>
      <span className="text-label text-airspace">{label}</span>
      <p className="mt-2 font-display text-[20px] leading-[1.15] tracking-[-0.01em]">
        {title}
      </p>
    </div>
  );
}
