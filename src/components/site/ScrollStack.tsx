import React, { useCallback, useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * ScrollStack — cards pin at the top of the viewport and stack on top of
 * each other as you scroll, scaling down as they go.
 *
 * Uses window scroll (the page already runs Lenis for inertial scrolling),
 * driven by a rAF loop so it stays in sync with smooth-scroll interpolation.
 */

export interface ScrollStackItemProps {
  itemClassName?: string;
  children: ReactNode;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({
  children,
  itemClassName = "",
}) => (
  <div
    className={`scroll-stack-card relative w-full box-border origin-top will-change-transform ${itemClassName}`.trim()}
    style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
  >
    {children}
  </div>
);

interface ScrollStackProps {
  className?: string;
  children: ReactNode;
  /** gap between cards before they stack (px) */
  itemDistance?: number;
  /** how much bigger each successive card ends up */
  itemScale?: number;
  /** vertical offset between stacked cards (px) */
  itemStackDistance?: number;
  /** where cards pin, as % of viewport height */
  stackPosition?: string;
  scaleEndPosition?: string;
  baseScale?: number;
  rotationAmount?: number;
  blurAmount?: number;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = "",
  itemDistance = 80,
  itemScale = 0.03,
  itemStackDistance = 26,
  stackPosition = "18%",
  scaleEndPosition = "10%",
  baseScale = 0.86,
  rotationAmount = 0,
  blurAmount = 2.5,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(new Map<number, Record<string, number>>());
  /** cached layout, measured on mount/resize instead of every frame */
  const metricsRef = useRef<{
    tops: number[];
    heights: number[];
    endTop: number;
    vh: number;
  }>({ tops: [], heights: [], endTop: 0, vh: 0 });
  const lastScrollRef = useRef(-1);

  const progress = (scrollTop: number, start: number, end: number) => {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    return (scrollTop - start) / (end - start);
  };

  const pct = (value: string | number, h: number) =>
    typeof value === "string" && value.includes("%")
      ? (parseFloat(value) / 100) * h
      : parseFloat(String(value));

  const offsetTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

  const measure = useCallback(() => {
    const cards = cardsRef.current;
    const m = metricsRef.current;
    m.vh = window.innerHeight;
    m.tops = cards.map((c) => offsetTop(c) - (c.__ssTranslate ?? 0));
    m.heights = cards.map((c) => c.offsetHeight);
    const endEl = scrollerRef.current?.querySelector(".scroll-stack-end") as HTMLElement | null;
    m.endTop = endEl ? offsetTop(endEl) : 0;
  }, []);

  const update = useCallback(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    // No mobile branch. Positioning is native sticky, so there is no scroll
    // compensation to lag behind touch; and the scale/dim recede measured free
    // on phones (59.9fps, 0 janky at 6x throttle) because the cards are ~193px
    // there against 544px on desktop, so far less area re-rasterises.

    const scrollTop = window.scrollY;
    if (Math.abs(scrollTop - lastScrollRef.current) < 0.5) return;
    lastScrollRef.current = scrollTop;

    const m = metricsRef.current;
    const containerHeight = m.vh;
    const stackPositionPx = pct(stackPosition, containerHeight);
    const scaleEndPositionPx = pct(scaleEndPosition, containerHeight);

    const pinOffsets = cards.map((_, i) => {
      const h = m.heights[i] * (baseScale + i * itemScale);
      return Math.min(stackPositionPx, containerHeight - 16 - h);
    });

    // Scroll offset at which card n comes to rest on the stack.
    const pinPoint = (n: number) => m.tops[n] - pinOffsets[n] - itemStackDistance * n;

    // Determine the currently focused (top) card once per frame.
    let topCardIndex = 0;
    for (let j = 0; j < cards.length; j++) {
      if (scrollTop >= pinPoint(j)) {
        topCardIndex = j;
      }
    }

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (!card) continue;
      const cardTop = m.tops[i];
      const stackPx = pinOffsets[i];

      // A card recedes across the whole run-up of the next card, rather than a
      // ~76px window at its own pin point. That is what makes the stacking read
      // as an animation: the card behind shrinks and dims steadily as the next
      // one travels up to cover it.
      const isLast = i === cards.length - 1;
      const triggerStart = pinPoint(i);
      const triggerEnd = isLast ? cardTop - scaleEndPositionPx : pinPoint(i + 1);

      const scaleProgress = isLast ? 0 : progress(scrollTop, triggerStart, triggerEnd);
      const targetScale = baseScale + i * itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount ? i * rotationAmount * scaleProgress : 0;

      // Dim continuously through the active transition, then in whole steps for
      // cards deeper in the stack (which are largely covered anyway). Depth used
      // to drive a per-frame blur() on up to three cards at once, repainting the
      // whole stack every frame; brightness alone reads the same for far less.
      const deeper = Math.max(0, topCardIndex - i - 1);
      const dim = Math.max(0.55, 1 - 0.16 * (scaleProgress + deeper));

      const next = {
        translateY: 0,
        // Quantised to 1/400. Scaling re-rasterises the card's text, so the
        // cost tracks the number of distinct scale values, not the range —
        // 1/1000 produced ~140 re-rasters across a recede for sub-pixel gain.
        scale: Math.round(scale * 400) / 400,
        rotation: Math.round(rotation * 100) / 100,
        blur: 0,
        dim: Math.round(dim * 100) / 100,
      };

      const prev = lastRef.current.get(i);
      const changed =
        !prev ||
        Math.abs(prev.scale - next.scale) > 0.002 ||
        Math.abs(prev.rotation - next.rotation) > 0.1 ||
        Math.abs(prev.dim - next.dim) > 0.01;

      if (changed) {
        // No translate: sticky owns the position. Scale and brightness are
        // both compositor-friendly, and a one-frame error in either is
        // invisible — unlike a one-frame error in position. A veil overlay was
        // tried instead of the filter and measured slower: an extra composited
        // layer per card costs more than the repaint it avoided.
        card.style.transform = `scale(${next.scale})${
          next.rotation ? ` rotate(${next.rotation}deg)` : ""
        }`;
        card.style.filter = next.dim < 1 ? `brightness(${next.dim})` : "";
        card.__ssTranslate = 0;
        lastRef.current.set(i, next);
      }
    }
  }, [
    baseScale,
    blurAmount,
    itemScale,
    itemStackDistance,
    rotationAmount,
    scaleEndPosition,
    stackPosition,
  ]);

  useLayoutEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = Array.from(root.querySelectorAll(".scroll-stack-card")) as HTMLElement[];
    cardsRef.current = cards;
    const cache = lastRef.current;

    cards.forEach((card, i) => {
      card.style.transformOrigin = "top center";
      card.style.backfaceVisibility = "hidden";
      card.style.willChange = "transform";
      // Position is handled by native sticky, not by JS. Compensating scroll
      // with a per-frame translate made every pinned card shudder whenever the
      // JS scroll value and the compositor's paint offset disagreed by a frame
      // — which is constant under Lenis. The compositor pins these for free.
      card.style.position = "sticky";
      card.style.top = `${pct(stackPosition, window.innerHeight) + i * itemStackDistance}px`;
      card.style.zIndex = String(10 + i);
    });

    // A sticky element only sticks while its containing block is still in view.
    // The last card had nothing but a 1px marker after it, so it had no range to
    // stick in and scrolled straight past the stack. This trailing space is what
    // it (and the cards under it) pin against.
    // A sticky card unsticks when its container's bottom edge reaches it, and
    // that moment depends on the card's own height. With cards of 544/544/504/
    // 470px the stack came apart on release: the shorter ones aligned to the
    // container bottom and shot up while the last card was still pinned, which
    // read as the last card dragging behind and then lurching after them.
    // Equal heights make them leave as one.
    const equalizeHeights = () => {
      cards.forEach((c) => (c.style.minHeight = ""));
      const tallest = Math.max(...cards.map((c) => c.offsetHeight));
      cards.forEach((c) => (c.style.minHeight = `${tallest}px`));
    };
    equalizeHeights();

    // itemDistance is tuned for desktop cards. A flat 80px between 193px phone
    // cards is 41% of the card, against 15% on desktop, so the stack read as
    // mostly empty space there. Sizing the gap from the card keeps the rhythm
    // the same at every viewport.
    const applyGaps = () => {
      const h = cards[0]?.offsetHeight ?? 0;
      const gap = Math.max(20, Math.min(itemDistance, Math.round(h * 0.18)));
      cards.forEach((c, i) => {
        c.style.marginBottom = i < cards.length - 1 ? `${gap}px` : "";
      });
    };
    applyGaps();

    const endEl = root.querySelector(".scroll-stack-end") as HTMLElement | null;
    const sizeEnd = () => {
      if (!endEl) return;
      //
      // On desktop this is what the last card pins against. It is a direct
      // trade-off: the hold the last card gets is roughly this height. Too
      // little and the stack is still being evicted while the last card is
      // arriving, so it never settles; too much and the scroll that follows is
      // dead — the stack is pinned with nothing below it, which reads as the
      // page freezing. A third of a viewport is long enough to register the
      // completed stack and short enough not to stall.
      endEl.style.height = `${Math.round(window.innerHeight * 0.34)}px`;
    };
    sizeEnd();

    const resetCards = () => {
      cards.forEach((c) => {
        c.style.transform = "";
        c.style.filter = "";
        c.style.position = "";
        c.style.top = "";
        c.style.zIndex = "";
        c.style.willChange = "transform, filter";
        c.style.minHeight = "";
        c.style.marginBottom = "";
        c.__ssTranslate = 0;
      });
      cache.clear();
    };

    if (reduced) return;

    measure();

    const onResize = () => {
      resetCards();
      equalizeHeights();
      applyGaps();
      sizeEnd();
      lastScrollRef.current = -1;
      measure();
    };
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(() => {
      lastScrollRef.current = -1;
      measure();
    });
    ro.observe(root);

    const tick = () => {
      update();
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      resetCards();
      cardsRef.current = [];
    };
  }, [itemDistance, measure, update]);

  return (
    <div ref={scrollerRef} className={`relative w-full ${className}`.trim()}>
      {children}
      <div className="scroll-stack-end w-full h-px" />
    </div>
  );
};

export default ScrollStack;

declare global {
  interface HTMLElement {
    __ssTranslate?: number;
  }
}
