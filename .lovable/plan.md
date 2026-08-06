
# MAHEE — Product-Launch Portfolio

A full rewrite from the current light "Museum" concept to a dark, premium, Linear/Vercel/Apple-tier experience. Same TanStack Start stack, same data (projects, resume, chat assistant), completely new shell.

## Direction

- **Palette:** `#050505` bg, glass surfaces `rgba(255,255,255,0.05)`, accent `#5B8CFF → #8A63FF`, text `#FFF` / `#A7A7A7`.
- **Type:** Satoshi (display, 80–110px hero), Inter (body), JetBrains Mono (labels).
- **Motion:** Framer Motion + Lenis smooth scroll + React Three Fiber for the hero cube. Spring physics everywhere.

## Architecture

Single `/` route composed of sections; each section is its own component. Fixed top nav (glass pill) + fixed side dock. Persistent AssistantChat + resume/social dock stay.

```text
/
├─ Loader          particle-assembled "SM" mark, progress bar, fade
├─ Hero            headline + roles + typing sub + CTAs + R3F glass cube (Projects/Skills/Experience/Leadership faces)
├─ Metrics         animated counters strip
├─ Projects        horizontal scroll showcase (Skairova hero, Warehouse OS, Adele)
├─ Skairova Deep   dashboard mock + AI search demo + KPIs + arch flow
├─ Experience      vertical stack of glass panels, click-to-expand
├─ Skills Galaxy   floating spheres (canvas), hover enlarge, click detail
├─ Achievements    glass "trophies" grid, hover tilt
├─ Testimonials    marquee row, pause on hover
└─ Contact         communication console, particle-burst submit
```

Background layer: animated particle field with mouse-reactive connections + slow aurora gradient underneath. Custom cursor (spring, context labels OPEN / VISIT / PLAY).

## What gets built

1. **Theme reset** in `src/styles.css` — swap the light museum tokens for the dark palette, glass utilities, aurora keyframes, and glow shadows. Keep Satoshi/Inter/JetBrains Mono already wired in `__root.tsx` (dark bg on `<html>`).
2. **`src/components/mahee/` (new folder)**:
   - `ParticleField.tsx` — canvas, ~180 nodes, mouse-reactive edges, aurora blob layer behind.
   - `Cursor.tsx` — dark-theme cursor with contextual label swap.
   - `Loader.tsx` — particle-assemble intro, one-time per session.
   - `TopNav.tsx` — glass pill nav (Work / Skairova / Experience / Skills / Contact).
   - `SideDock.tsx` — merges existing resume + GitHub + Facebook dock, restyled.
   - `Hero.tsx` — massive display headline, role rotator, typed sub-line, CTAs, right side embeds `HeroCube`.
   - `HeroCube.tsx` — R3F cube, MeshTransmissionMaterial, 4 face labels, drag to rotate, click face → smooth scroll to section. Reduced-motion fallback: static isometric SVG cube.
   - `Metrics.tsx` — count-up strip.
   - `ProjectsShowcase.tsx` — horizontal pinned scroll, 3 project slides with floating mock previews, independent copy animations, per-slide accent tint.
   - `SkairovaDeep.tsx` — flagship room: mock dashboard, animated NL search bar, KPI tiles, arch flow diagram.
   - `Experience.tsx` — glass panels stack, framer layout expand on click.
   - `SkillsGalaxy.tsx` — canvas-based orbit of tech spheres, hover enlarge, click detail modal.
   - `Achievements.tsx` — glass trophy cards with 3D tilt.
   - `Testimonials.tsx` — infinite marquee, pause-on-hover.
   - `Contact.tsx` — "communication console" with staggered field reveal and particle-burst submit.
3. **`src/routes/index.tsx`** — rewrite to compose the new sections, mount `ParticleField`, `Cursor`, `Loader`, `TopNav`, `SideDock`, `AssistantChat`. Update SEO title/description/og for the new positioning.
4. **`src/routes/__root.tsx`** — set `<html>` bg to `#050505`, keep viewport + safe-area handling, keep font links.
5. **Retire** museum components from being imported (files stay on disk): all of `src/components/museum/*`. Same for the earlier `os/*` and `journey/*` sets already dormant.
6. **Lenis** for smooth scroll (already common on this stack). No GSAP — Framer Motion + scroll-linked transforms are enough and cheaper.
7. **Perf & a11y**: R3F cube behind `IntersectionObserver` mount; particle field capped by DPR; `prefers-reduced-motion` disables particles, cube drag, typing loop, and marquee; keyboard-reachable nav; single `<main>` in the route; semantic tokens only.
8. **Easter eggs**: type "hire" → confetti burst (canvas); Konami → toggles a `dev-mode` overlay showing simple arch diagram; double-click logo → cycles accent hue (CSS var).

## Technical notes

- Install: `lenis`, `@react-three/fiber`, `@react-three/drei`, `three`, `canvas-confetti` (only what's missing — will check before running `bun add`).
- All colors driven by CSS vars in `src/styles.css` (no hardcoded `bg-black` / `text-white` in components) — Tailwind v4 `@theme` tokens.
- Chat widget (`AssistantChat`) restyled to sit on the dark theme; logic untouched.
- Resume PDF, sitemap, robots, favicon — untouched.

## Scope note

This is a large single-turn build. I'll ship a polished v1 of every section listed above (functional + on-brand). Deep sub-features (video embeds per project, MDX case studies, full Konami dev-mode diagrams, testimonial CMS) are v2 — I'll stub them tastefully so the surface reads complete.

Confirm and I'll build it.
