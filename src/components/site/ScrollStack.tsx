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
    mobile: boolean;
  }>({ tops: [], heights: [], endTop: 0, vh: 0, mobile: false });
  const lastScrollRef = useRef(-1);

  const applyMobileStack = useCallback(() => {
    // Mobile: fully static, non-overlapping cards in normal document flow.
    cardsRef.current.forEach((card) => {
      card.style.position = "static";
      card.style.top = "";
      card.style.zIndex = "";
      card.style.transform = "none";
      card.style.filter = "";
      card.style.willChange = "auto";
      card.__ssTranslate = 0;
    });
  }, []);


  const progress = (scrollTop: number, start: number, end: number) => {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    return (scrollTop - start) / (end - start);
  };

  const pct = (value: string | number, h: number) =>
    typeof value === "string" && value.includes("%")
      ? (parseFloat(value) / 100) * h
      : parseFloat(String(value));

  const offsetTop = (el: HTMLElement) =>
    el.getBoundingClientRect().top + window.scrollY;

  const measure = useCallback(() => {
    const cards = cardsRef.current;
    const m = metricsRef.current;
    m.vh = window.innerHeight;
    m.mobile =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(hover: none)").matches;
    m.tops = cards.map((c) => offsetTop(c) - (c.__ssTranslate ?? 0));
    m.heights = cards.map((c) => c.offsetHeight);
    const endEl = scrollerRef.current?.querySelector(
      ".scroll-stack-end"
    ) as HTMLElement | null;
    m.endTop = endEl ? offsetTop(endEl) : 0;
  }, []);

  const update = useCallback(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    // Touch scrolling is composited separately from JavaScript. Moving the
    // cards with scrollY on every frame makes them visibly lag and shake on
    // phones, so mobile uses native sticky positioning instead.
    if (metricsRef.current.mobile) return;

    const scrollTop = window.scrollY;
    if (Math.abs(scrollTop - lastScrollRef.current) < 0.5) return;
    lastScrollRef.current = scrollTop;

    const m = metricsRef.current;
    const containerHeight = m.vh;
    const stackPositionPx = pct(stackPosition, containerHeight);
    const scaleEndPositionPx = pct(scaleEndPosition, containerHeight);
    const blurPx = blurAmount;

    const pinOffsets = cards.map((_, i) => {
      const h = m.heights[i] * (baseScale + i * itemScale);
      return Math.min(stackPositionPx, containerHeight - 16 - h);
    });

    // Determine the currently focused (top) card once per frame.
    let topCardIndex = 0;
    for (let j = 0; j < cards.length; j++) {
      if (scrollTop >= m.tops[j] - pinOffsets[j] - itemStackDistance * j) {
        topCardIndex = j;
      }
    }

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (!card) continue;
      const cardTop = m.tops[i];
      const stackPx = pinOffsets[i];

      const triggerStart = cardTop - stackPx - itemStackDistance * i;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinStart = triggerStart;
      const pinEnd = m.endTop - containerHeight / 2;

      const scaleProgress = progress(scrollTop, triggerStart, triggerEnd);
      const targetScale = baseScale + i * itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount ? i * rotationAmount * scaleProgress : 0;

      const depth = i < topCardIndex ? topCardIndex - i : 0;
      const blur = depth * blurPx;
      const dim = depth ? Math.max(0.45, 1 - depth * 0.22) : 1;

      let translateY = 0;
      if (scrollTop >= pinStart && scrollTop <= pinEnd) {
        translateY = scrollTop - cardTop + stackPx + itemStackDistance * i;
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPx + itemStackDistance * i;
      }

      const next = {
        translateY: Math.round(translateY * 10) / 10,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100,
        dim: Math.round(dim * 100) / 100,
      };

      const prev = lastRef.current.get(i);
      const changed =
        !prev ||
        Math.abs(prev.translateY - next.translateY) > 0.1 ||
        Math.abs(prev.scale - next.scale) > 0.001 ||
        Math.abs(prev.rotation - next.rotation) > 0.1 ||
        Math.abs(prev.blur - next.blur) > 0.1 ||
        Math.abs(prev.dim - next.dim) > 0.01;

      if (changed) {
        card.style.transform = `translate3d(0, ${next.translateY}px, 0) scale(${next.scale})${
          next.rotation ? ` rotate(${next.rotation}deg)` : ""
        }`;
        card.style.filter =
          next.blur > 0
            ? `blur(${next.blur}px) brightness(${next.dim})`
            : next.dim < 1
              ? `brightness(${next.dim})`
              : "";
        card.__ssTranslate = next.translateY;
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
    const cards = Array.from(
      root.querySelectorAll(".scroll-stack-card")
    ) as HTMLElement[];
    cardsRef.current = cards;
    const cache = lastRef.current;

    cards.forEach((card, i) => {
      if (i < cards.length - 1) card.style.marginBottom = `${itemDistance}px`;
      card.style.transformOrigin = "top center";
      card.style.backfaceVisibility = "hidden";
      card.style.willChange = "transform, filter";
    });

    const resetCards = () => {
      cards.forEach((c) => {
        c.style.transform = "";
        c.style.filter = "";
        c.style.position = "";
        c.style.top = "";
        c.style.zIndex = "";
        c.style.willChange = "transform, filter";
        c.__ssTranslate = 0;
      });
      cache.clear();
    };

    if (reduced) return;

    measure();
    if (metricsRef.current.mobile) applyMobileStack();

    const onResize = () => {
      resetCards();
      lastScrollRef.current = -1;
      measure();
      if (metricsRef.current.mobile) applyMobileStack();
    };
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(() => {
      lastScrollRef.current = -1;
      measure();
      if (metricsRef.current.mobile) applyMobileStack();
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
  }, [applyMobileStack, itemDistance, measure, update]);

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
