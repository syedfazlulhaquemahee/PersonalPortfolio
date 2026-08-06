import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export function Concourse() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    // "fold and fly" — then open the mailto so it actually delivers
    setTimeout(() => {
      setSent(true);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:mahisyed077@gmail.com?subject=${encodeURIComponent(
        "Hello from your museum"
      )}&body=${body}`;
    }, 1200);
  };

  const reset = () => {
    setForm({ name: "", email: "", message: "" });
    setSending(false);
    setSent(false);
  };

  return (
    <section
      id="concourse"
      className="relative py-32 md:py-48 marble border-t border-hairline overflow-hidden"
      aria-label="Contact concourse"
    >
      {/* Circular skylight */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 size-[700px] rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(247,247,245,0) 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 size-[420px] rounded-full border border-ink/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 size-[300px] rounded-full border border-ink/5"
      />

      <div className="mx-auto max-w-[1200px] px-6 md:px-10 relative">
        <div className="text-center">
          <p className="text-mono text-slate">Hall 07 · Concourse</p>
          <h2 className="text-display mt-6 text-5xl md:text-7xl lg:text-8xl text-ink">
            Write me a <em className="italic text-accent-blue font-normal">letter.</em>
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-slate text-lg">
            Open to full-time roles, collaborations, and the occasional weird side project.
            Fastest way to reach me is here — or straight to my inbox.
          </p>
        </div>

        {/* Desk */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8">
            <div className="relative">
              <AnimatePresence mode="wait">
                {!sent ? (
                  <motion.form
                    key="letter"
                    onSubmit={submit}
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      sending
                        ? {
                            y: -600,
                            rotate: -18,
                            scale: 0.4,
                            opacity: 0,
                          }
                        : { opacity: 1, y: 0, rotate: 0, scale: 1 }
                    }
                    exit={{ opacity: 0 }}
                    transition={
                      sending
                        ? { duration: 1.1, ease: [0.7, 0, 0.3, 1] }
                        : { duration: 0.6 }
                    }
                    className="relative bg-white rounded-2xl border border-hairline p-8 md:p-12 kinetic-shadow"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(180deg, transparent 0, transparent 38px, rgba(0,0,0,0.04) 39px)",
                    }}
                  >
                    <div className="text-mono text-slate">To: Syed Mahee</div>

                    <div className="mt-6 space-y-6">
                      <label className="block">
                        <span className="text-mono text-slate">Your name</span>
                        <input
                          data-magnetic
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="mt-2 w-full bg-transparent border-b border-hairline focus:border-ink outline-none py-2 text-ink text-lg font-medium"
                          placeholder="…"
                        />
                      </label>
                      <label className="block">
                        <span className="text-mono text-slate">Where to reach you</span>
                        <input
                          data-magnetic
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="mt-2 w-full bg-transparent border-b border-hairline focus:border-ink outline-none py-2 text-ink text-lg font-medium"
                          placeholder="you@somewhere.com"
                        />
                      </label>
                      <label className="block">
                        <span className="text-mono text-slate">The letter</span>
                        <textarea
                          data-magnetic
                          required
                          rows={5}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="mt-2 w-full bg-transparent border-b border-hairline focus:border-ink outline-none py-2 text-ink text-lg font-normal resize-none leading-relaxed"
                          placeholder="Dear Syed, …"
                          style={{ fontSize: "16px" }}
                        />
                      </label>
                    </div>

                    <div className="mt-10 flex items-center justify-between">
                      <span className="text-mono text-slate">Sealed with intent</span>
                      <button
                        type="submit"
                        data-magnetic
                        disabled={sending}
                        className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-ink text-white hover:bg-accent-blue transition-colors disabled:opacity-50"
                      >
                        <span>Fold & send</span>
                        <span aria-hidden>✈</span>
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative bg-white rounded-2xl border border-hairline p-12 md:p-16 kinetic-shadow text-center"
                  >
                    <div className="text-mono text-slate">Delivered</div>
                    <h3 className="mt-6 text-display text-3xl md:text-5xl text-ink">
                      Your letter is in the wind.
                    </h3>
                    <p className="mt-4 text-slate">
                      Your mail app just opened — hit send there to actually deliver it.
                    </p>
                    <button
                      data-magnetic
                      onClick={reset}
                      className="mt-8 pill text-ink hover:border-ink/40 transition-colors"
                    >
                      Write another
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* airplane trail while sending */}
              <AnimatePresence>
                {sending && (
                  <motion.svg
                    key="plane"
                    className="absolute -top-40 left-1/2 -translate-x-1/2 pointer-events-none"
                    initial={{ opacity: 0, y: 100, rotate: -15 }}
                    animate={{ opacity: 1, y: -600, rotate: -25 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, ease: [0.7, 0, 0.3, 1] }}
                    width="60"
                    height="60"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#101010"
                    strokeWidth="1"
                  >
                    <path d="M2 21 L23 12 L2 3 L2 10 L17 12 L2 14 Z" fill="#fff" />
                  </motion.svg>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right side — direct channels */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 rounded-2xl border border-hairline bg-white">
              <div className="text-mono text-slate">Or, more directly</div>
              <a
                href="mailto:mahisyed077@gmail.com"
                data-magnetic
                className="mt-3 flex items-center gap-3 text-ink hover:text-accent-blue transition-colors"
              >
                <Mail className="size-4" />
                mahisyed077@gmail.com
              </a>
            </div>
            <a
              href="https://linkedin.com/in/syedmahee"
              target="_blank"
              rel="noreferrer"
              data-magnetic
              className="flex items-center justify-between p-5 rounded-2xl border border-hairline bg-white hover:border-ink/30 transition-colors"
            >
              <span className="flex items-center gap-3 text-ink">
                <Linkedin className="size-4" />
                LinkedIn
              </span>
              <span aria-hidden>↗</span>
            </a>
            <a
              href="https://github.com/syedfazlulhaquemahee?tab=repositories"
              target="_blank"
              rel="noreferrer"
              data-magnetic
              className="flex items-center justify-between p-5 rounded-2xl border border-hairline bg-white hover:border-ink/30 transition-colors"
            >
              <span className="flex items-center gap-3 text-ink">
                <Github className="size-4" />
                GitHub
              </span>
              <span aria-hidden>↗</span>
            </a>
            <a
              href="/Syed_Mahee_Resume.pdf"
              download
              data-magnetic
              className="flex items-center justify-between p-5 rounded-2xl bg-ink text-white hover:bg-accent-blue transition-colors"
            >
              <span>Download resume</span>
              <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <div className="mt-24 text-center text-mono text-slate">
          © {new Date().getFullYear()} · The Museum · Curated by Syed Mahee
        </div>
      </div>
    </section>
  );
}
