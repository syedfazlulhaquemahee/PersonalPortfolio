import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Bot, MessageCircle, X, Send, Sparkles } from "lucide-react";
import { askAssistant } from "@/lib/ask-assistant.functions";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "What's Syed's AWS experience?",
  "Tell me about Skairova.",
  "What did he build for Warehouse OS?",
  "Is he open to full-time roles?",
];

const MIN_INTERVAL_MS = 1500;

const NUDGE_COPY = [
  "Want the quick version? Ask me about Syed.",
  "Got a question about his experience? I've got answers.",
  "Ask me anything about Syed's background →",
];

export function AssistantChat({ onOpenChange }: { onOpenChange?: (open: boolean) => void } = {}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nudgeVisible, setNudgeVisible] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  const lastSubmitRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ask = useServerFn(askAssistant);

  // Pick a random nudge copy so it feels fresh
  const nudgeText = useRef(NUDGE_COPY[Math.floor(Math.random() * NUDGE_COPY.length)]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Proactive nudge: show after 4-6s or on scroll past hero
  useEffect(() => {
    if (nudgeDismissed || open) return;

    const delay = 4000 + Math.random() * 2000; // 4-6s
    const timer = setTimeout(() => {
      setNudgeVisible(true);
    }, delay);

    const handleScroll = () => {
      const hero = document.getElementById("hero");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        if (rect.bottom < 0) {
          setNudgeVisible(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [nudgeDismissed, open]);

  // Hide nudge when chat opens + notify parent
  useEffect(() => {
    if (open) setNudgeVisible(false);
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  async function submit(q: string) {
    const question = q.trim();
    if (!question || loading) return;
    const now = Date.now();
    if (now - lastSubmitRef.current < MIN_INTERVAL_MS) return;
    lastSubmitRef.current = now;

    setError(null);
    setInput("");
    setMessages((m) => [...m, { role: "user", content: question }]);
    setLoading(true);
    try {
      const res = await ask({ data: { question: question.slice(0, 500) } });
      setMessages((m) => [...m, { role: "assistant", content: res.answer }]);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Something went wrong.";
      setError(msg);
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Sorry — I couldn't reach the assistant. You can email Syed directly at mahisyed077@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating bubble */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Ask about Syed"}
        className="group fixed bottom-5 right-5 z-40 md:bottom-6 md:right-6"
      >
        <span className="absolute inset-0 rounded-full bg-[color:var(--accent-1)] blur-2xl opacity-25 transition-opacity group-hover:opacity-45" />
        <span className="relative flex size-12 items-center justify-center rounded-full border border-[color:var(--accent-1)]/55 bg-[color:var(--bg)] shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_16px_40px_-18px_rgba(200,255,94,0.9)] transition-all group-hover:-translate-y-0.5 group-hover:shadow-[0_0_36px_rgba(200,255,94,0.28)] md:size-14">
          {open ? (
            <X className="size-5 text-[color:var(--ink)]" />
          ) : (
            <MessageCircle className="size-5 text-[color:var(--accent-1)]" />
          )}
        </span>
      </button>

      {/* Proactive nudge bubble */}
      {nudgeVisible && !open && !nudgeDismissed && (
        <div
          className="fixed bottom-20 right-3 z-40 max-w-[min(21rem,calc(100vw-6rem))] animate-in fade-in slide-in-from-bottom-2 duration-300 md:bottom-24 md:right-6"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="glass relative rounded-2xl px-4 py-3 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.9)]">
            <button
              type="button"
              onClick={() => setNudgeDismissed(true)}
              aria-label="Dismiss"
              className="absolute right-2 top-2 text-[color:var(--ink-soft)]/50 transition-colors hover:text-[color:var(--ink)]"
            >
              <X className="size-3" />
            </button>
            <p
              className="cursor-pointer pr-4 text-[13px] leading-relaxed text-[color:var(--ink-soft)]"
              onClick={() => setOpen(true)}
            >
              {nudgeText.current}
            </p>
            {/* little arrow pointing down to the chat button */}
            <div className="absolute -bottom-1.5 right-5 h-3 w-3 rotate-45 border-b border-r border-[color:var(--line)] bg-[color:var(--bg-2)]" />
          </div>
        </div>
      )}

      {/* Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Ask about Syed"
          className="fixed inset-x-3 bottom-20 z-40 flex h-[min(680px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-[28px] border border-[color:var(--line)] bg-[color:var(--bg)]/92 shadow-[0_30px_100px_-38px_rgba(0,0,0,0.95),0_0_70px_-45px_rgba(200,255,94,0.9)] backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-4 duration-200 sm:inset-x-auto sm:right-5 sm:w-[420px] md:bottom-24 md:right-6 md:h-[min(680px,78vh)]"
        >
          {/* header */}
          <div className="relative border-b border-[color:var(--line)] px-4 py-4">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--accent-1)]/70 to-transparent" />
            <div className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-[color:var(--accent-1)]/45 bg-[color:var(--accent-1)]/10">
                <Sparkles className="size-4 text-[color:var(--accent-1)]" />
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-mono">Portfolio assistant</div>
                <div className="mt-1 truncate text-sm font-medium text-[color:var(--ink)]">
                  Ask about Syed’s work, skills, or background
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="inline-flex size-8 items-center justify-center rounded-full text-[color:var(--ink-soft)] transition-colors hover:bg-white/5 hover:text-[color:var(--ink)]"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          {/* messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-sm [scrollbar-color:rgba(200,255,94,0.35)_transparent]"
          >
            {messages.length === 0 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[color:var(--line)] bg-white/[0.025] p-4">
                  <div className="mb-2 flex items-center gap-2 text-[color:var(--ink)]">
                    <Bot className="size-4 text-[color:var(--accent-1)]" />
                    <span className="text-sm font-semibold">How can I help?</span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
                    Ask me anything about Syed’s experience, projects, skills, or fit for a role.
                  </p>
                </div>
                <div className="grid gap-2">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => submit(s)}
                      className="group rounded-2xl border border-[color:var(--line)] bg-white/[0.025] px-3.5 py-3 text-left text-[13px] leading-snug text-[color:var(--ink-soft)] transition-colors hover:border-[color:var(--accent-1)]/45 hover:bg-[color:var(--accent-1)]/[0.07] hover:text-[color:var(--ink)]"
                    >
                      <span className="mr-2 text-[color:var(--accent-1)] opacity-70 transition-opacity group-hover:opacity-100">
                        ↳
                      </span>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[86%] rounded-2xl rounded-br-md bg-[color:var(--accent-1)] px-3.5 py-2.5 text-[13px] font-medium leading-relaxed text-[color:var(--primary-foreground)] shadow-[0_10px_30px_-22px_rgba(200,255,94,1)]"
                      : "max-w-[90%] rounded-2xl rounded-bl-md border border-[color:var(--line)] bg-white/[0.035] px-3.5 py-2.5 text-[13px] leading-relaxed text-[color:var(--ink)] whitespace-pre-wrap"
                  }
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-1.5 text-[12px] text-[color:var(--ink-soft)]">
                <span className="size-1.5 rounded-full bg-[color:var(--accent-1)] animate-pulse" />
                <span
                  className="size-1.5 rounded-full bg-[color:var(--accent-1)] animate-pulse"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="size-1.5 rounded-full bg-[color:var(--accent-1)] animate-pulse"
                  style={{ animationDelay: "300ms" }}
                />
                <span className="ml-1">thinking…</span>
              </div>
            )}
          </div>

          {/* input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="flex items-end gap-2 border-t border-[color:var(--line)] bg-[color:var(--bg-2)]/45 px-3 py-3"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit(input);
                }
              }}
              rows={1}
              maxLength={500}
              placeholder="Ask about Syed's experience…"
              className="max-h-28 min-h-10 flex-1 resize-none rounded-2xl border border-[color:var(--line)] bg-white/[0.03] px-3.5 py-2.5 text-base text-[color:var(--ink)] placeholder:text-[color:var(--ink-dim)] focus:border-[color:var(--accent-1)]/45 focus:outline-none md:text-[13px]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[color:var(--accent-1)] text-[color:var(--primary-foreground)] transition hover:-translate-y-0.5 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
            >
              <Send className="size-4" />
            </button>
          </form>
          {error && (
            <div className="bg-[color:var(--bg-2)]/45 px-4 pb-3 text-[11px] text-red-300/80">
              {error}
            </div>
          )}
        </div>
      )}
    </>
  );
}
