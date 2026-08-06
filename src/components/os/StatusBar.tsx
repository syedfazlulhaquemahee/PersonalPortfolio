import { useEffect, useState } from "react";
import { Wifi, BatteryFull, Signal } from "lucide-react";

export function StatusBar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000 * 30);
    return () => clearInterval(t);
  }, []);

  const timeStr = time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

  return (
    <div
      className="fixed top-0 inset-x-0 z-[80] h-8 glass border-b border-hairline flex items-center justify-between px-3 md:px-4 text-mono text-foreground/80"
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-neon hud-pulse" />
          <span className="neon-text">MAHEE.OS</span>
          <span className="opacity-50 hidden sm:inline">v1.0</span>
        </span>
        <span className="hidden md:inline opacity-40">·</span>
        <span className="hidden md:inline opacity-60">operator: guest</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenPalette}
          className="hidden md:inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-hairline hover:border-neon/60 hover:text-neon transition-colors"
        >
          <span className="opacity-70">Search</span>
          <kbd className="opacity-90 font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/5 border border-hairline">⌘K</kbd>
        </button>
        <span className="hidden sm:inline-flex items-center gap-1.5 opacity-70">
          <Signal className="size-3" /> <Wifi className="size-3" /> <BatteryFull className="size-3" />
        </span>
        <span className="tabular-nums">{timeStr}</span>
      </div>
    </div>
  );
}
