import { Github, Linkedin, FileDown } from "lucide-react";

const items = [
  { href: "/Syed_Mahee_Resume.pdf", label: "Resume", Icon: FileDown, download: true, cursor: "DOWNLOAD" },
  { href: "https://github.com/syedmahee", label: "GitHub", Icon: Github, cursor: "VISIT" },
  { href: "https://linkedin.com/in/syedmahee", label: "LinkedIn", Icon: Linkedin, cursor: "VISIT" },
];

export function SideDock({ hidden }: { hidden?: boolean }) {
  if (hidden) return null;
  return (
    <div className="fixed bottom-4 left-4 xl:bottom-6 xl:left-6 z-[95] flex xl:flex-col gap-2">

      {items.map(({ href, label, Icon, download, cursor }) => (
        <a
          key={label}
          href={href}
          target={download ? undefined : "_blank"}
          rel="noreferrer"
          download={download}
          data-cursor={cursor}
          aria-label={label}
          className="glass size-11 md:size-12 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors"
        >
          <Icon className="size-4 md:size-5" />
        </a>
      ))}
    </div>
  );
}
