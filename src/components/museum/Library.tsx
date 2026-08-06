import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const BOOKS = [
  {
    title: "Algorithms",
    color: "#1a3c2a",
    pages: [
      "Sorting, searching, graphs — the daily bread.",
      "Favorite chapter: dynamic programming as memory of past mistakes.",
      "Currently re-reading: Skiena's algorithm design manual.",
    ],
  },
  {
    title: "System Design",
    color: "#0c2340",
    pages: [
      "Building things that don't fall over at 3am.",
      "Queues, idempotency, back-pressure, and the myth of stateless.",
      "Reference: Kleppmann, Designing Data-Intensive Applications.",
    ],
  },
  {
    title: "Machine Learning",
    color: "#5c2018",
    pages: [
      "From gradient descent to transformers.",
      "The bitter lesson keeps winning.",
      "Currently: post-training + evaluation, less about parameter counts.",
    ],
  },
  {
    title: "AI Products",
    color: "#2d6bff",
    pages: [
      "How to ship AI that actually helps a user.",
      "Latency, honesty, and the small UX moves that build trust.",
      "Case study: Skairova's intent layer.",
    ],
  },
  {
    title: "Software Engineering",
    color: "#3d3d3d",
    pages: [
      "Craft beats cleverness every single week.",
      "Small PRs, boring code, ruthless naming.",
      "Reference: A Philosophy of Software Design.",
    ],
  },
  {
    title: "Product Sense",
    color: "#c9a84c",
    pages: [
      "The thing the user is really trying to do.",
      "Reduce steps, reduce anxiety, add polish where the eye lingers.",
      "Notebook, always.",
    ],
  },
  {
    title: "Leadership",
    color: "#4a6741",
    pages: [
      "Learned it the slow way — mentoring 30+ students.",
      "Clarity is kindness. Ownership is contagious.",
      "Ongoing.",
    ],
  },
  {
    title: "Founding",
    color: "#6b3a2a",
    pages: [
      "Building Skairova taught me raising money is the smallest hard problem.",
      "Talking to users beats every framework.",
      "In progress.",
    ],
  },
];

export function Library() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="library"
      className="relative py-32 md:py-48"
      aria-label="Library"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="text-mono text-slate hall-eyebrow">Hall 06 · Library</p>
        <h2 className="text-display mt-8 text-4xl md:text-6xl lg:text-7xl max-w-4xl">
          Shelves of what I keep learning. Pull a book — it opens.
        </h2>

        <div className="mt-16 rounded-2xl border border-hairline bg-white p-8 md:p-12 kinetic-shadow overflow-hidden">
          <div className="flex items-end gap-2 md:gap-3 min-h-[240px] justify-center flex-wrap">
            {BOOKS.map((b, i) => (
              <Spine key={b.title} b={b} i={i} onOpen={() => setOpen(i)} />
            ))}
          </div>
          <div className="mt-6 h-1 bg-ink/10 rounded-full" />
          <div className="mt-2 text-mono text-slate text-center">— shelf 01 · non-fiction · always growing —</div>
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <BookModal book={BOOKS[open]} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function Spine({
  b,
  i,
  onOpen,
}: {
  b: (typeof BOOKS)[number];
  i: number;
  onOpen: () => void;
}) {
  const height = 200 + ((i * 17) % 60);
  return (
    <motion.button
      data-magnetic
      onClick={onOpen}
      whileHover={{ y: -12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-t-sm rounded-b-sm text-white flex items-center justify-center overflow-hidden border border-black/10"
      style={{
        background: `linear-gradient(90deg, ${b.color} 0%, ${shade(b.color, -18)} 100%)`,
        width: 42 + ((i * 5) % 14),
        height,
        writingMode: "vertical-rl",
      }}
      aria-label={`Open book: ${b.title}`}
    >
      <span className="text-mono text-[10px] tracking-[0.24em] opacity-90 rotate-180">
        {b.title.toUpperCase()}
      </span>
      <span className="absolute top-3 inset-x-1 h-px bg-white/20" />
      <span className="absolute bottom-3 inset-x-1 h-px bg-white/20" />
    </motion.button>
  );
}

function BookModal({
  book,
  onClose,
}: {
  book: (typeof BOOKS)[number];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-3xl w-full grid md:grid-cols-2 rounded-2xl overflow-hidden bg-white border border-hairline kinetic-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        {/* left cover */}
        <div
          className="p-8 md:p-12 text-white flex flex-col justify-between min-h-[420px]"
          style={{
            background: `linear-gradient(140deg, ${book.color} 0%, ${shade(book.color, -25)} 100%)`,
          }}
        >
          <div className="text-mono opacity-70">Volume · Library</div>
          <div>
            <h3 className="text-display text-4xl md:text-5xl leading-tight">{book.title}</h3>
            <p className="mt-4 opacity-80 text-sm">by Syed Mahee · ongoing edition</p>
          </div>
        </div>
        {/* right pages */}
        <div className="p-8 md:p-12 bg-paper-2">
          <button
            data-magnetic
            onClick={onClose}
            aria-label="Close book"
            className="absolute top-4 right-4 size-10 rounded-full bg-white border border-hairline flex items-center justify-center hover:bg-ink hover:text-white transition-colors"
          >
            <X className="size-4" />
          </button>
          <div className="text-mono text-slate mb-6">Excerpts</div>
          <ol className="space-y-6">
            {book.pages.map((p, i) => (
              <li key={i} className="flex gap-4">
                <span className="text-mono text-slate mt-1">0{i + 1}</span>
                <p className="text-ink leading-relaxed">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </motion.div>
    </motion.div>
  );
}

function shade(hex: string, amount: number) {
  const h = hex.replace("#", "");
  const num = parseInt(h, 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
  return `rgb(${r}, ${g}, ${b})`;
}
