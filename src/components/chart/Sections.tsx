import { ArrowUpRight, Download } from "lucide-react";
import { WAYPOINTS } from "@/data/waypoints";
import { Section, LabelRow, BlockHeading } from "./Section";

export function Sections() {
  return (
    <>
      <SectionDPRTR />
      <SectionABOUT />
      <SectionSKAIR />
      <SectionWRHSE />
      <SectionCLARN />
      <SectionADLPH />
      <SectionSTACK />
      <SectionARRVL />
    </>
  );
}

/* ─────────────────────────  DPRTR  ───────────────────────── */

function SectionDPRTR() {
  const wp = WAYPOINTS[0];
  return (
    <Section wp={wp} index={0} eyebrow="Departure · Filed 2026">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-8">
          <p className="text-label reveal">01 · DPRTR</p>
          <h1
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{
              fontSize: "clamp(40px, 8vw, 104px)",
              animationDelay: "60ms",
            }}
          >
            I build software that<br />
            <span className="text-airspace">makes decisions easier.</span>
          </h1>
          <p
            className="reveal mt-8 measure text-[18px] leading-[1.6] text-ink"
            style={{ animationDelay: "120ms" }}
          >
            Syed Mahee — software engineer. Adelphi CS '26. I've built a flight
            booking platform, a warehouse operating system, and I keep a
            290-room hotel's systems running.
          </p>

          <div
            className="reveal mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "180ms" }}
          >
            <a
              href="#skair"
              className="inline-flex items-center gap-2 rounded-[2px] bg-airspace px-5 py-3 text-[13px] font-medium tracking-wide text-white"
              style={{ transitionDuration: "var(--dur-fast)", transitionTimingFunction: "var(--ease-out)" }}
            >
              See the work
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href="/Syed_Mahee_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-[2px] border border-ink/25 px-5 py-3 text-[13px] font-medium text-ink hover:border-airspace"
              style={{ transitionDuration: "var(--dur-fast)", transitionTimingFunction: "var(--ease-out)" }}
            >
              <Download className="size-4" />
              Résumé
            </a>
          </div>

          <p
            className="reveal mt-8 font-mono text-[11px] tracking-[0.14em] text-ink-soft uppercase"
            style={{ animationDelay: "240ms" }}
          >
            New York, NY · Open to Remote / Hybrid / Relocation incl. Ireland
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ─────────────────────────  ABOUT  ───────────────────────── */

function SectionABOUT() {
  const wp = WAYPOINTS[1];
  return (
    <Section wp={wp} index={1} eyebrow="About">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-7">
          <p className="text-label reveal">02 · ABOUT</p>
          <h2
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{ fontSize: "clamp(32px, 5.5vw, 64px)", animationDelay: "60ms" }}
          >
            Builder of systems that decide.
          </h2>

          <div className="reveal mt-8 space-y-6 text-[17px] leading-[1.7] text-ink measure" style={{ animationDelay: "120ms" }}>
            <p>
              What drives the work: building software that helps people make
              better decisions with less effort. Every project on this page is
              a version of that.
            </p>
            <p>
              How he works: takes ownership of the whole problem, iterates
              fast, writes for the person who maintains it next. When there's
              a choice between clever and explainable, picks explainable — a
              system nobody can reason about is a system nobody can fix at 2am.
            </p>
            <p>
              Where he's headed: full-time software, full-stack, backend, or
              AI/ML engineering.
            </p>
          </div>
        </div>

        <aside className="col-span-12 lg:col-span-5 mt-10 lg:mt-0">
          <div className="panel p-6 md:p-7">
            <div className="flex items-center justify-between hairline-b pb-3">
              <span className="text-label">Fact sheet · 02 / A</span>
              <span className="text-label text-airspace">CURRENT</span>
            </div>
            <div className="mt-4">
              <LabelRow k="BASE"   v="NEW YORK, NY" />
              <LabelRow k="DEGREE" v="B.S. COMPUTER SCIENCE (SOFTWARE ENG.) · ADELPHI '26" />
              <LabelRow k="STATUS" v="OPEN TO OFFERS" />
              <LabelRow k="RANGE"  v="REMOTE · HYBRID · ONSITE · RELOCATION" />
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}

/* ─────────────────────────  SKAIR  ───────────────────────── */

function SectionSKAIR() {
  const wp = WAYPOINTS[2];
  return (
    <Section wp={wp} index={2} eyebrow="SOFTWARE ENGINEER · AI FLIGHT BOOKING PLATFORM">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-8">
          <p className="text-label reveal">03 · SKAIR · SKAIROVA</p>
          <h2
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{ fontSize: "clamp(30px, 4.8vw, 56px)", animationDelay: "60ms" }}
          >
            Flight search that answers <span className="text-airspace">"should I book this?"</span> instead of just "here are 400 results."
          </h2>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-x-6 md:gap-[56px] gap-y-10">
        <div className="col-span-12 md:col-span-4 space-y-3">
          <BlockHeading label="Problem" title="Comparing near-identical flights." />
          <p className="text-[15px] leading-[1.65] text-ink">
            Booking flights means comparing dozens of near-identical options
            across variables that don't line up — price, layover, timing,
            airline reliability. The result is a spreadsheet, not a decision.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 space-y-3">
          <BlockHeading label="Approach" title="Conversational, ranked, explained." />
          <p className="text-[15px] leading-[1.65] text-ink">
            A conversational search layer over live inventory. Options are
            scored on the axes that matter for the trip and returned with the
            reason each one is on the list — not just its price.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 space-y-3">
          <BlockHeading label="Result" title="A short list, not a wall." />
          <p className="text-[15px] leading-[1.65] text-ink">
            The user sees a handful of ranked options and the tradeoffs
            between them. Booking becomes a decision instead of a
            comparison chart.
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-8">
          <div className="panel p-5">
            <div className="flex items-center justify-between hairline-b pb-3">
              <span className="text-label">Stack</span>
              <span className="text-label text-airspace">PROD</span>
            </div>
            <p className="mt-3 font-mono text-[12px] tracking-[0.08em] uppercase text-ink">
              TypeScript · React · Node · Postgres · Edge Workers · LLM Orchestration
            </p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex items-end gap-3 mt-6 lg:mt-0">
          <a
            href="https://skairova.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-[2px] bg-airspace px-4 py-2.5 text-[13px] font-medium text-white"
          >
            Live site <ArrowUpRight className="size-4" />
          </a>
          <a
            href="#arrvl"
            className="inline-flex items-center gap-2 rounded-[2px] border border-ink/25 px-4 py-2.5 text-[13px] font-medium text-ink hover:border-airspace"
          >
            Technical write-up
          </a>
        </div>
      </div>
    </Section>
  );
}

/* ─────────────────────────  WRHSE  ───────────────────────── */

function SectionWRHSE() {
  const wp = WAYPOINTS[3];
  return (
    <Section wp={wp} index={3} eyebrow="PROTOTYPE · MULTI-STORE INVENTORY & OPS">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-9">
          <p className="text-label reveal">04 · WRHSE · WAREHOUSE OS</p>
          <h2
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{ fontSize: "clamp(30px, 4.6vw, 54px)", animationDelay: "60ms" }}
          >
            <span className="font-mono text-airspace">«N»</span> SKUs across <span className="font-mono text-airspace">«N»</span> stores, and one screen that tells you what to do about it.
          </h2>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-12 gap-x-6 md:gap-[56px] gap-y-10">
        <div className="col-span-12 md:col-span-4 space-y-3">
          <BlockHeading label="Problem" title="Inventory scattered across locations." />
          <p className="text-[15px] leading-[1.65] text-ink">
            Multi-store retail runs on spreadsheets that go stale by lunch.
            Managers can see everything and decide nothing — the dashboard
            hides the three actions that actually matter today.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 space-y-3">
          <BlockHeading label="Approach" title="Recommendations, not read-outs." />
          <p className="text-[15px] leading-[1.65] text-ink">
            One live inventory model across locations, with an AI layer that
            surfaces the few operational calls each day — restock, transfer,
            flag — and explains each one. No dashboard dumping.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4 space-y-3">
          <BlockHeading label="Result" title="A daily action queue." />
          <p className="text-[15px] leading-[1.65] text-ink">
            A ranked queue of decisions, filtered by role. Staff execute; the
            model learns which recommendations get accepted and why the
            others don't.
          </p>
        </div>
      </div>

      <div className="mt-12 panel p-6">
        <span className="text-label text-airspace">Engineering decision</span>
        <p className="mt-3 text-[15px] leading-[1.7] text-ink measure">
          Inventory state is stored as an append-only ledger of stock events,
          not a mutable per-SKU row. It's more storage and a little more
          query work, but every number on the screen is reproducible from
          first principles — you can replay the day and see exactly why the
          system asked for a transfer. Debugging an ops tool is nine tenths
          of running one, so "explainable state" beat "cheap reads" every
          time we hit an incident.
        </p>
      </div>
    </Section>
  );
}

/* ─────────────────────────  CLARN  ───────────────────────── */

function SectionCLARN() {
  const wp = WAYPOINTS[4];
  return (
    <Section wp={wp} index={4} eyebrow="IT SUPPORT SPECIALIST · JUN 2026 – PRESENT">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-8">
          <p className="text-label reveal">05 · CLARN · CLARION HOTEL</p>
          <h2
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{ fontSize: "clamp(30px, 4.6vw, 54px)", animationDelay: "60ms" }}
          >
            Systems that hold up when a guest is at the counter at 11pm.
          </h2>
          <p className="reveal mt-8 measure text-[17px] leading-[1.65] text-ink" style={{ animationDelay: "120ms" }}>
            Administers the Choice Advantage property management system for a
            290-room hotel. Front-desk software, network, user access, and
            hardware — the things that have to work, right now, every night.
          </p>
        </div>

        <aside className="col-span-12 lg:col-span-4 mt-10 lg:mt-0">
          <div className="panel p-6">
            <div className="flex items-center justify-between hairline-b pb-3">
              <span className="text-label">Ops · 05 / A</span>
              <span className="text-label text-airspace">LIVE</span>
            </div>
            <ul className="mt-4 space-y-4">
              <OpsLine k="Rooms"    v="290" note="Choice Advantage PMS" />
              <OpsLine k="Uptime"   v="«uptime»" note="Front-desk systems" />
              <OpsLine k="Tickets"  v="«tickets»" note="Resolved / month" />
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-12 grid grid-cols-12 gap-x-6 md:gap-[56px] gap-y-8">
        <div className="col-span-12 md:col-span-4">
          <BlockHeading label="Scope" title="Property management" />
          <p className="mt-3 text-[15px] leading-[1.65] text-ink">
            Choice Advantage PMS across 290 rooms. Account admin, rate
            configuration, and the boring emergencies that keep check-in from
            failing.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4">
          <BlockHeading label="Scope" title="Network & hardware" />
          <p className="mt-3 text-[15px] leading-[1.65] text-ink">
            Front-desk terminals, printers, guest-facing Wi-Fi, and the
            switch closet nobody wants to open on a Sunday.
          </p>
        </div>
        <div className="col-span-12 md:col-span-4">
          <BlockHeading label="Scope" title="Access & escalation" />
          <p className="mt-3 text-[15px] leading-[1.65] text-ink">
            User provisioning, vendor coordination, and first-response
            triage when a system fails during a check-in rush.
          </p>
        </div>
      </div>
    </Section>
  );
}

function OpsLine({ k, v, note }: { k: string; v: string; note: string }) {
  return (
    <li>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-label">{k}</span>
        <span className="font-display text-[26px] leading-none tracking-[-0.02em]">{v}</span>
      </div>
      <p className="mt-1 text-[13px] text-ink-soft">{note}</p>
    </li>
  );
}

/* ─────────────────────────  ADLPH  ───────────────────────── */

function SectionADLPH() {
  const wp = WAYPOINTS[5];
  const items = [
    {
      date: "2022 – 2026",
      title: "B.S. Computer Science (Software Engineering)",
      org: "Adelphi University",
      note: "Degree program with a systems bent.",
    },
    {
      date: "2024 – 2026",
      title: "Technologist",
      org: "Adelphi University",
      note: "Supported campus technology and end users.",
    },
    {
      date: "2023 – 2025",
      title: "Academic Supervisor",
      org: "Bridges to Adelphi",
      note: "Supervised and supported students in a program for neurodivergent learners.",
    },
  ];
  return (
    <Section wp={wp} index={5} eyebrow="Education & early roles">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-7">
          <p className="text-label reveal">06 · ADLPH · ADELPHI</p>
          <h2
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{ fontSize: "clamp(30px, 4.6vw, 54px)", animationDelay: "60ms" }}
          >
            The person others come to when a system stops working.
          </h2>
          <p className="reveal mt-8 measure text-[17px] leading-[1.65] text-ink" style={{ animationDelay: "120ms" }}>
            One pattern runs through the degree and the roles: fix the thing
            in front of you, then write down what actually broke so it
            doesn't take the next person by surprise.
          </p>
        </div>
      </div>

      <div className="mt-14">
        <div className="hairline-b hairline-t py-2 grid grid-cols-[140px_1fr_180px] gap-6 items-center">
          <span className="text-label">Date</span>
          <span className="text-label">Role · Organization</span>
          <span className="text-label hidden md:inline">Note</span>
        </div>
        {items.map((it) => (
          <div
            key={it.title}
            className="hairline-b py-6 grid grid-cols-[140px_1fr_180px] gap-6 items-start"
          >
            <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-ink">{it.date}</span>
            <div>
              <p className="font-display text-[20px] leading-tight tracking-[-0.01em]">{it.title}</p>
              <p className="text-label mt-1">{it.org}</p>
            </div>
            <p className="hidden md:block text-[14px] text-ink leading-snug">{it.note}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ─────────────────────────  STACK  ───────────────────────── */

function SectionSTACK() {
  const wp = WAYPOINTS[6];
  const cats: [string, string[]][] = [
    ["Languages",         ["TypeScript", "Python", "SQL", "Go (reading)"]],
    ["Frontend",          ["React", "Next.js", "TanStack Start", "Tailwind", "Three.js / R3F"]],
    ["Backend & APIs",    ["Node", "Edge Workers", "REST", "tRPC", "Server Functions"]],
    ["Data & Databases",  ["Postgres", "Supabase", "SQLite", "Redis", "Vector stores"]],
    ["AI / ML",           ["LLM orchestration", "RAG pipelines", "Embeddings", "Evals"]],
    ["Infrastructure",    ["Cloudflare", "Vercel", "Docker", "CI/CD", "Observability"]],
  ];
  return (
    <Section wp={wp} index={6} eyebrow="Legend · tools & stack">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-7">
          <p className="text-label reveal">07 · STACK</p>
          <h2
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{ fontSize: "clamp(30px, 4.6vw, 54px)", animationDelay: "60ms" }}
          >
            Chart legend — what I reach for.
          </h2>
          <p className="reveal mt-8 measure text-[17px] leading-[1.65] text-ink" style={{ animationDelay: "120ms" }}>
            Ordered strongest-first within each category — the ones I'd want
            to be interviewed on before the ones I'd want to learn on.
          </p>
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
        {cats.map(([cat, items]) => (
          <div key={cat} className="hairline-t pt-4">
            <span className="text-label">{cat}</span>
            <p className="mt-3 text-[16px] leading-[1.7] text-ink">
              {items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ─────────────────────────  ARRVL  ───────────────────────── */

function SectionARRVL() {
  const wp = WAYPOINTS[7];
  const year = new Date().getFullYear();
  return (
    <Section wp={wp} index={7} eyebrow="Arrival · contact">
      <div className="grid grid-cols-12 gap-x-6 md:gap-[72px]">
        <div className="col-span-12 lg:col-span-8">
          <p className="text-label reveal">08 · ARRVL</p>
          <h2
            id={`${wp.id}-title`}
            className="text-display reveal mt-6"
            style={{ fontSize: "clamp(48px, 9vw, 128px)", animationDelay: "60ms" }}
          >
            Let's <span className="text-airspace">talk.</span>
          </h2>
          <p className="reveal mt-8 measure text-[18px] leading-[1.6] text-ink" style={{ animationDelay: "120ms" }}>
            I'm looking for full-time software engineering roles. If you're
            hiring, I'll reply the same day.
          </p>

          <div className="reveal mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "180ms" }}>
            <a
              href="mailto:hello@syedmahee.com"
              className="inline-flex items-center gap-2 rounded-[2px] bg-airspace px-5 py-3 text-[13px] font-medium text-white"
            >
              hello@syedmahee.com <ArrowUpRight className="size-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/syedmahee/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-ink/25 px-5 py-3 text-[13px] font-medium text-ink hover:border-airspace"
            >
              LinkedIn <ArrowUpRight className="size-4" />
            </a>
            <a
              href="https://github.com/syedmahee"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] border border-ink/25 px-5 py-3 text-[13px] font-medium text-ink hover:border-airspace"
            >
              GitHub <ArrowUpRight className="size-4" />
            </a>
            <a
              href="/Syed_Mahee_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-[2px] border border-ink/25 px-5 py-3 text-[13px] font-medium text-ink hover:border-airspace"
            >
              <Download className="size-4" /> Résumé
            </a>
          </div>
        </div>
      </div>

      <p className="mt-16 font-mono text-[11px] tracking-[0.18em] uppercase text-ink-soft">
        EOF · SYED MAHEE · {year} · Built with React Three Fiber
      </p>
    </Section>
  );
}
