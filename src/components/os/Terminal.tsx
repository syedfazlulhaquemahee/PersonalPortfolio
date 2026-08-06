import { useEffect, useRef, useState } from "react";

type Line = { type: "in" | "out" | "sys"; text: string };

const BANNER = [
  "MAHEE.OS v1.0.0 — interactive shell",
  "Type `help` to list commands. Try `whoami`, `projects`, `skills`.",
];

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  whoami        → who is Syed Mahee",
    "  projects      → list featured projects",
    "  skills        → dump the stack",
    "  experience    → work history (short)",
    "  contact       → uplink coordinates",
    "  resume        → open resume PDF",
    "  clear         → clear the terminal",
  ],
  whoami: [
    "Syed Fazlul Haque Mahee — Software Engineer",
    "New York · BSc CS @ Adelphi University (May 2026)",
    "Builds full-stack + AI-integrated products end-to-end.",
  ],
  projects: [
    "01 · Skairova              → AI flight booking · $25K angel-funded",
    "02 · Warehouse OS          → AI-driven operations platform (12 modules)",
    "03 · Adele                 → Adelphi University AI chatbot",
    "run `open skairova` or `open warehouse` to visit.",
  ],
  skills: [
    "languages   : Python · Java · JS · TS · SQL",
    "frameworks  : React · Next.js · Node · Express",
    "ai/llm      : Gemini · OpenAI · RAG · Agentic tools",
    "data        : Postgres · MongoDB · Supabase",
    "cloud/devops: AWS · Docker · Git · CI/CD",
  ],
  experience: [
    "2026— · IT Support Specialist  @ Clarion Hotel",
    "2025— · Software Engineer       @ Skairova",
    "2025  · Technologist            @ Adelphi University",
    "2025  · Academic Supervisor     @ Bridges to Adelphi",
  ],
  contact: [
    "email   : mahisyed077@gmail.com",
    "linkedin: linkedin.com/in/syedmahee",
    "github  : github.com/syedfazlulhaquemahee",
    "location: Ronkonkoma, NY",
  ],
};

function runCommand(raw: string): { out: string[]; action?: () => void } {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return { out: [] };
  if (cmd === "clear") return { out: ["__clear__"] };
  if (cmd === "resume") {
    return {
      out: ["opening resume…"],
      action: () => window.open("/Syed_Mahee_Resume.pdf", "_blank"),
    };
  }
  if (cmd.startsWith("open ")) {
    const target = cmd.slice(5).trim();
    const map: Record<string, string> = {
      skairova: "https://skairova.com",
      warehouse: "https://warehouse-operating-system-prototyp.vercel.app/",
      github: "https://github.com/syedfazlulhaquemahee",
      linkedin: "https://linkedin.com/in/syedmahee",
    };
    if (map[target]) {
      return {
        out: [`opening ${target}…`],
        action: () => window.open(map[target], "_blank"),
      };
    }
    return { out: [`open: unknown target "${target}"`] };
  }
  if (COMMANDS[cmd]) return { out: COMMANDS[cmd] };
  return { out: [`command not found: ${cmd}. type \`help\`.`] };
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(
    BANNER.map((t) => ({ type: "sys" as const, text: t }))
  );
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const submit = (raw: string) => {
    const next: Line[] = [...lines, { type: "in", text: raw }];
    const { out, action } = runCommand(raw);
    if (out[0] === "__clear__") {
      setLines([]);
    } else {
      setLines([...next, ...out.map((t) => ({ type: "out" as const, text: t }))]);
    }
    if (raw.trim()) setHistory((h) => [raw, ...h].slice(0, 40));
    setHistIdx(-1);
    setInput("");
    action?.();
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") submit(input);
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      const ni = Math.min(histIdx + 1, history.length - 1);
      if (ni >= 0) {
        setHistIdx(ni);
        setInput(history[ni]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const ni = Math.max(histIdx - 1, -1);
      setHistIdx(ni);
      setInput(ni === -1 ? "" : history[ni]);
    }
  };

  return (
    <div
      className="glass neon-ring rounded-xl overflow-hidden font-mono text-sm"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-hairline bg-black/30">
        <span className="size-3 rounded-full bg-red-500/70" />
        <span className="size-3 rounded-full bg-yellow-500/70" />
        <span className="size-3 rounded-full bg-green-500/70" />
        <span className="ml-3 text-mono text-muted-foreground">
          mahee@os · ~/portfolio
        </span>
      </div>

      <div
        ref={scrollRef}
        className="p-4 md:p-6 h-[380px] overflow-y-auto space-y-1 leading-relaxed"
      >
        {lines.map((l, i) => {
          if (l.type === "in") {
            return (
              <div key={i} className="text-foreground">
                <span className="text-neon">➜</span>{" "}
                <span className="text-muted-foreground">mahee</span>{" "}
                <span className="text-neon">$</span> {l.text}
              </div>
            );
          }
          if (l.type === "sys") {
            return (
              <div key={i} className="text-muted-foreground">
                {l.text}
              </div>
            );
          }
          return (
            <div key={i} className="text-foreground/90 whitespace-pre-wrap">
              {l.text}
            </div>
          );
        })}

        <div className="flex items-center pt-2">
          <span className="text-neon">➜</span>
          <span className="ml-2 text-muted-foreground">mahee</span>
          <span className="mx-2 text-neon">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent outline-none text-foreground caret-neon"
            style={{ fontSize: "16px" }}
            placeholder="try `help`…"
            aria-label="terminal input"
          />
        </div>
      </div>
    </div>
  );
}
