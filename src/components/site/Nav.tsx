import { useEffect, useState } from "react";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-all duration-500"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 0px) + 14px)" }}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div
          className={`flex items-center justify-between rounded-full px-4 md:px-6 py-2.5 transition-all duration-500 ${
            scrolled ? "glass" : "bg-transparent border border-transparent"
          }`}
        >
          <a
            href="#top"
            aria-label="Syed Mahee — home"
            className="group flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className="inline-block shrink-0 bg-gradient-to-br from-[color:var(--accent-1)] to-[color:var(--accent-2)] bg-clip-text font-sans text-[26px] font-black leading-none text-transparent"
              style={{ fontFamily: '"Arial Black", Arial, sans-serif', letterSpacing: "0.02em" }}
            >
              SM
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display truncate text-[15px] font-semibold tracking-[-0.02em] text-[color:var(--ink)]">
                Syed Mahee
              </span>
              <span className="text-mono truncate text-[9px] tracking-[0.18em] text-[color:var(--ink-soft)] mt-0.5">
                SOFTWARE ENGINEER
              </span>
            </span>

          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-[color:var(--ink-soft)]">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[color:var(--ink)] transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:mahisyed077@gmail.com"
            className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-[color:var(--primary-foreground)]"
            style={{ background: "var(--accent-1)" }}
          >
            Let's talk
          </a>
          <a
            href="#contact"
            className="md:hidden text-sm text-[color:var(--ink-soft)] hover:text-[color:var(--ink)]"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
