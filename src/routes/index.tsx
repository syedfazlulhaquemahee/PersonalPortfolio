import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Aurora } from "@/components/site/Aurora";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Experience } from "@/components/site/Experience";
import { Projects } from "@/components/site/Projects";
import { Skills } from "@/components/site/Skills";
import { Contact } from "@/components/site/Contact";
import { SectionDivider } from "@/components/site/Reveal";
import { AssistantChat } from "@/components/AssistantChat";
import { SideDock } from "@/components/mahee/SideDock";
import { useSmoothScroll } from "@/components/site/useSmoothScroll";
import ClickSpark from "@/components/site/ClickSpark";
import { HeroLight } from "@/components/site/HeroLight";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Syed Mahee — Software Engineer & Founder" },
      {
        name: "description",
        content:
          "Portfolio of Syed Mahee — full-stack software engineer at Skairova. AI-powered products, operations platforms, and systems that make decisions easier.",
      },
      { property: "og:title", content: "Syed Mahee — Software Engineer & Founder" },
      {
        property: "og:description",
        content:
          "Full-stack software engineer. Skairova ($25K raised), Warehouse OS (15K+ SKUs), Adele AI chatbot.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Syed Mahee — Software Engineer & Founder" },
      {
        name: "twitter:description",
        content: "Full-stack engineer & founder. Building AI-integrated products end-to-end.",
      },
    ],
  }),
  component: Portfolio,
});

export function Portfolio() {
  const [chatOpen, setChatOpen] = useState(false);
  useSmoothScroll();

  return (
    <ClickSpark sparkColor="#C8FF5E" sparkSize={9} sparkRadius={17} sparkCount={8} duration={420}>
      <Aurora />
      {/* Key light. No z-index: as a positioned element it paints in DOM order —
          above the body background and Aurora, below Nav/main which come later.
          HeroLight picks the WebGL shader or a static gradient by device. */}
      <HeroLight />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[color:var(--accent-1)] focus:text-black focus:px-3 focus:py-2 focus:rounded-md"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="relative">
        <Hero />
        <SectionDivider className="my-4" />
        <About />
        <SectionDivider className="my-4" />
        <Experience />
        <SectionDivider className="my-4" />
        <Projects />
        <SectionDivider className="my-4" />
        <Skills />
        <SectionDivider className="my-4" />
        <Contact />
      </main>
      <SideDock hidden={chatOpen} />
      <AssistantChat onOpenChange={setChatOpen} />
    </ClickSpark>
  );
}
