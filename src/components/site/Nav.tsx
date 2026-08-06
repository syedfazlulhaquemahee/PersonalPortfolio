import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import StaggeredMenu from "./StaggeredMenu";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

/* Phones previously had no navigation at all — only a bare "Contact" link.
   StaggeredMenu supplies the full menu below md; the glass pill below is
   hidden there and takes over from md up. */
const MENU_ITEMS = LINKS.map((l) => ({
  label: l.label,
  ariaLabel: `Go to ${l.label} section`,
  link: l.href,
}));

/* Icons rather than names; the label stays as the accessible name and tooltip. */
const MENU_SOCIALS = [
  {
    label: "GitHub",
    link: "https://github.com/syedmahee",
    icon: <Github className="size-5" />,
  },
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/syedmahee",
    icon: <Linkedin className="size-5" />,
  },
  {
    label: "Email",
    link: "mailto:mahisyed077@gmail.com",
    icon: <Mail className="size-5" />,
  },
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
    <>
      <div className="md:hidden">
        <StaggeredMenu
          position="right"
          items={MENU_ITEMS}
          socialItems={MENU_SOCIALS}
          displaySocials
          displayItemNumbering={false}
          colors={["#17171C", "#0A0A0B"]}
          accentColor="#C8FF5E"
          menuButtonColor="#F5F5F0"
          openMenuButtonColor="#F5F5F0"
          logoUrl="/favicon.svg"
          isFixed
        />
      </div>

      <header
        className="fixed top-0 inset-x-0 z-50 hidden transition-all duration-500 md:block"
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
                <a
                  key={l.href}
                  href={l.href}
                  className="hover:text-[color:var(--ink)] transition-colors"
                >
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
    </>
  );
}
