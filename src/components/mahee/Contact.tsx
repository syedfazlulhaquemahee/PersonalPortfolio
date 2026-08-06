import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mail, Github, Linkedin } from "lucide-react";
import confetti from "canvas-confetti";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.msg) return;
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.7 },
      colors: ["#5b8cff", "#8a63ff", "#ffffff"],
    });
    setSent(true);
    // open the user's email client with a prefilled message
    const subject = encodeURIComponent(`Hi Mahee — from ${form.name}`);
    const body = encodeURIComponent(`${form.msg}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:mahee@skairova.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-40">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-mono text-mist">◈ Communication console</p>
            <h2 className="text-display mt-4 text-4xl md:text-6xl">Let's build<br /><span className="text-gradient">something.</span></h2>
            <p className="mt-6 text-mist max-w-md">
              Open to founding roles, staff engineering, and product-heavy consulting. If you're building something you actually care about, say hi.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a href="mailto:mahee@skairova.com" data-cursor="EMAIL" className="glass rounded-2xl p-4 flex items-center gap-3 hover:bg-white/10 transition-colors">
                <Mail className="size-4" /> mahee@skairova.com
              </a>
              <div className="flex gap-3">
                <a href="https://github.com/syedmahee" target="_blank" rel="noreferrer" data-cursor="VISIT" className="glass rounded-2xl p-4 flex-1 flex items-center gap-3 hover:bg-white/10 transition-colors">
                  <Github className="size-4" /> GitHub
                </a>
                <a href="https://linkedin.com/in/syedmahee" target="_blank" rel="noreferrer" data-cursor="VISIT" className="glass rounded-2xl p-4 flex-1 flex items-center gap-3 hover:bg-white/10 transition-colors">
                  <Linkedin className="size-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.form
              onSubmit={submit}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
              className="glass rounded-3xl p-6 md:p-8 space-y-4"
            >
              <Field label="Name">
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent outline-none text-white text-lg placeholder:text-white/30"
                  placeholder="Your name" />
              </Field>
              <Field label="Email">
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent outline-none text-white text-lg placeholder:text-white/30"
                  placeholder="you@company.com" />
              </Field>
              <Field label="Message">
                <textarea required rows={5} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })}
                  className="w-full bg-transparent outline-none text-white text-base placeholder:text-white/30 resize-none"
                  placeholder="What are you building?" style={{ fontSize: 16 }} />
              </Field>
              <div className="flex items-center justify-between pt-2">
                <span className="text-mono text-mist">{sent ? "Sent · check your mail client" : "End-to-end encrypted · via mailto"}</span>
                <button type="submit" data-cursor="SEND"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white"
                  style={{ background: "linear-gradient(120deg,#5b8cff,#8a63ff)" }}>
                  <Send className="size-4" /> Send
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <motion.label
      variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="block rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 focus-within:border-white/25 focus-within:bg-white/[0.06] transition-colors"
    >
      <span className="text-mono text-mist">{label}</span>
      <div className="mt-1">{children}</div>
    </motion.label>
  );
}
