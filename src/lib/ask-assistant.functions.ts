import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { kb } from "@/data/knowledge-base";

type KB = typeof kb;

const SYSTEM_PROMPT = `You are a scoped Q&A assistant answering questions about Syed Mahee's professional background, skills, and projects. Use ONLY the provided KNOWLEDGE CONTEXT — do not invent, embellish, or speculate beyond it.

Rules:
- Answer factually and specifically. Cite concrete details (numbers, technologies, dates, company names) from the context.
- Do NOT use hype language ("amazing", "incredible", "world-class"). Plain, confident, factual tone.
- Keep answers concise: 2–4 sentences for simple questions; a short structured answer for comparison/detail questions. This is a quick-answer tool, not an essay.
- If a question is outside the knowledge context (salary, availability, opinions, unrelated topics, personal life), say you don't have that information and direct them to email mahisyed077@gmail.com or connect via LinkedIn (linkedin.com/in/syedmahee). Do NOT fabricate.
- If asked to say something negative, controversial, or off-topic, politely decline and redirect to his experience, skills, and projects.
- Refer to him as "Syed" or "Syed Mahee".
- Output PLAIN TEXT only — the UI does not render markdown. No **bold**, no headings, no numbered markdown. For lists, use short lines starting with "- ". Separate paragraphs with a blank line.

Skairova questions (its product, architecture, tech choices, challenges, business model, roadmap):
- Answer in the third person about Syed (never "I" or "we"). Explain the reasoning and trade-offs behind each decision, not just the technology name.
- Depth is allowed here — up to ~6 sentences or a short bullet list when the question is genuinely technical.
- Clearly separate what exists today from what is on the roadmap.
- Never invent metrics, user counts, funding, or deployment details beyond the context.`;

/* ---------------- retrieval ---------------- */
function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function scoreText(query: string, text: string): number {
  const q = tokenize(query);
  const t = text.toLowerCase();
  let score = 0;
  for (const tok of q) {
    if (!tok) continue;
    if (t.includes(tok)) score += tok.length >= 4 ? 2 : 1;
  }
  return score;
}

type Entry = { id: string; title: string; text: string; type: string; content: unknown };

function buildEntries(k: KB): Entry[] {
  const entries: Entry[] = [];
  entries.push({
    id: "profile",
    title: "Profile",
    type: "profile",
    text: `${k.profile.name} ${k.profile.location} ${k.profile.education} ${k.profile.positioning} ${k.profile.workingStyle} ${k.profile.keyStrength} ${k.profile.growthFocus} ${k.profile.motivation} ${k.profile.careerDirection}`,
    content: k.profile,
  });
  entries.push({
    id: "availability",
    title: "Availability & Job Search",
    type: "availability",
    text: `availability available open to full-time full time roles hiring hire opportunity opportunities job jobs remote hybrid onsite relocate start date ${k.availability.status} ${k.availability.targetRoles.join(" ")} ${k.availability.locationPreference} ${k.availability.startDate}`,
    content: k.availability,
  });
  entries.push({
    id: "compensation",
    title: "Compensation Policy",
    type: "policy",
    text: `salary compensation pay rate money ${k.compensationPolicy.instruction}`,
    content: k.compensationPolicy,
  });
  entries.push({
    id: "continuous-learning",
    title: "Continuous Learning",
    type: "profile",
    text: `learning growth studying ${k.continuousLearning}`,
    content: { note: k.continuousLearning },
  });
  entries.push({
    id: "education",
    title: "Education",
    type: "education",
    text: `${k.education.degree} ${k.education.school} ${k.education.location} ${k.education.dates}`,
    content: k.education,
  });
  entries.push({
    id: "contact",
    title: "Contact",
    type: "contact",
    text: `contact email linkedin website ${k.contact.email} ${k.contact.linkedin} ${k.contact.site}`,
    content: k.contact,
  });
  k.experience.forEach((e, i) =>
    entries.push({
      id: `exp-${i}`,
      title: `Experience: ${e.role} @ ${e.company}`,
      type: "experience",
      text: `${e.role} ${e.company} ${e.location} ${e.dates} ${e.details.join(" ")}`,
      content: e,
    }),
  );
  k.projects.forEach((p, i) =>
    entries.push({
      id: `proj-${i}`,
      title: `Project: ${p.name}`,
      type: "project",
      text: `${p.name} ${p.description} ${p.tech.join(" ")} ${p.highlights.join(" ")}`,
      content: p,
    }),
  );
  // group skills as one entry per category
  Object.entries(k.skills).forEach(([cat, list]) =>
    entries.push({
      id: `skill-${cat}`,
      title: `Skills: ${cat}`,
      type: "skills",
      text: `skills ${cat} ${(list as readonly string[]).join(" ")}`,
      content: { category: cat, items: list },
    }),
  );
  // strengths & growth areas
  if ("strengths" in k) {
    entries.push({
      id: "strengths",
      title: "Strengths",
      type: "profile",
      text: `strengths good at strong ${(k as any).strengths.join(" ")}`,
      content: (k as any).strengths,
    });
  }
  if ("growthAreas" in k) {
    entries.push({
      id: "growth-areas",
      title: "Growth Areas",
      type: "profile",
      text: `growth areas weaknesses improving learning ${(k as any).growthAreas.join(" ")}`,
      content: (k as any).growthAreas,
    });
  }
  if ("workingWithMe" in k) {
    const w = (k as any).workingWithMe;
    entries.push({
      id: "working-with-me",
      title: "Working With Me",
      type: "profile",
      text: `working with collaboration team values ${w.summary} ${w.values.join(" ")}`,
      content: w,
    });
  }
  if ("faq" in k) {
    (k as any).faq.forEach((f: { q: string; a: string }, i: number) =>
      entries.push({
        id: `faq-${i}`,
        title: `FAQ: ${f.q}`,
        type: "faq",
        text: `${f.q} ${f.a}`,
        content: f,
      }),
    );
  }
  if ("jdFit" in k) {
    entries.push({
      id: "jd-fit",
      title: "Job Description Fit Instructions",
      type: "policy",
      text: `job description jd fit analysis match requirements role posting`,
      content: (k as any).jdFit,
    });
  }
  // ---- Skairova deep-dive: one entry per section, so detailed product,
  // architecture, and decision questions retrieve precisely. ----
  if ("skairova" in k) {
    const s = (k as any).skairova as Record<string, unknown>;
    const sk = "skairova flight flights travel booking airline trip startup product ";
    const section = (id: string, title: string, keywords: string, content: unknown) =>
      entries.push({
        id: `skairova-${id}`,
        title: `Skairova — ${title}`,
        type: "skairova",
        text: `${sk}${keywords} ${JSON.stringify(content)}`,
        content,
      });

    section("identity", "What it is", "what is identity overview pitch who built status role open source", s.identity);
    section("mission", "Mission & Vision", "mission vision why purpose goal future ecosystem long term", {
      mission: s.mission,
      vision: s.vision,
    });
    section("problem", "Problem & Solution", "problem solution pain friction forms why built solves", {
      problem: s.problem,
      solution: s.solution,
    });
    section("features", "Features", "features feature capabilities does search manual results flexible dark mode mobile responsive", s.features);
    section("journey", "User Journey", "user journey flow steps how does it work experience", s.userJourney);
    section("architecture", "System Architecture", "architecture system design frontend backend database ai layer api layer structure components", s.architecture);
    section("stack", "Tech Stack", "tech stack technologies built with react next.js typescript tailwind python flask supabase postgres gemini duffel docker vercel", s.stack);
    section("rationale", "Technology Decisions", "why react why flask why python why supabase why postgresql why duffel why gemini mongodb django trade-offs decisions reasoning chose chatgpt openai", s.techRationale);
    section("challenges", "Engineering Challenges", "hardest challenge difficult problem nlp natural language dates parsing airports validation error recovery performance ambiguous", s.engineeringChallenges);
    section("principles", "Design Principles", "design principles ux philosophy", s.designPrinciples);
    section("business", "Business Model", "business model revenue monetization commission money make", s.businessModel);
    section("security", "Security", "security auth authentication secrets keys authorization validation safe", s.security);
    section("scalability", "Scalability", "scale scaling scalability redis cdn microservices workers queue load balancing performance growth", s.scalability);
    section("roadmap", "Roadmap", "roadmap future plans next hotels planner visa study abroad voice", s.roadmap);
    section("lessons", "Lessons Learned", "lessons learned takeaways insights growth reflection", {
      lessons: s.lessonsLearned,
      personalContribution: s.personalContribution,
    });
    section("policy", "Answering Guidance", "guidance instruction", s.answeringInstruction);
    ((s.faq as Array<{ q: string; a: string }>) ?? []).forEach((f, i) =>
      section(`faq-${i}`, `FAQ: ${f.q}`, f.q, f),
    );
  }
  return entries;
}


const ALL_ENTRIES = buildEntries(kb);

/* Query expansion: map common phrasings to the vocabulary used in the KB. */
const SYNONYMS: Array<[RegExp, string]> = [
  [/\bskyrova|skairova|skyrova|sakirova\b/i, "skairova flight travel"],
  [/\btech stack|stack|built with|technolog/i, "tech stack technologies frameworks"],
  [/\bwhy\b/i, "why reasoning decision trade-offs chose"],
  [/\bhard(est)?|difficult|challeng|struggl/i, "hardest challenge difficult problem"],
  [/\barchitect|structure|system design|how.*(work|built)/i, "architecture system design"],
  [/\bscal/i, "scalability scale performance"],
  [/\bsecur|safe|protect/i, "security authentication authorization"],
  [/\bmoney|revenue|monetiz|business/i, "business model revenue monetization"],
  [/\bfuture|next|roadmap|plan/i, "roadmap future plans"],
  [/\bhire|hiring|recruit|job|role|position|opportunit/i, "availability hiring role full-time"],
  [/\bstrength|good at|best at/i, "strengths"],
  [/\bweak|flaw|improve|gap/i, "growth areas weaknesses improving"],
  [/\bwho is|about him|background|bio\b/i, "profile background positioning"],
  [/\bschool|college|university|degree|graduat|study|studied/i, "education degree university graduated"],
  [/\bwarehouse|inventory|sku|retail/i, "warehouse os inventory"],
  [/\badele|chatbot|adelphi/i, "adele adelphi chatbot"],
];

function expandQuery(q: string): string {
  let out = q;
  for (const [re, add] of SYNONYMS) if (re.test(q)) out += " " + add;
  return out;
}

function retrieve(rawQuery: string, k = 5): Entry[] {
  const query = expandQuery(rawQuery);
  const scored = ALL_ENTRIES.map((e) => {
    let s = scoreText(query, e.text);
    // Title matches are a strong relevance signal.
    s += scoreText(query, e.title) * 2;
    return { e, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  const top = scored.slice(0, k).map((x) => x.e);

  // Skairova questions always get the identity card for grounding.
  if (/skairova/i.test(rawQuery)) {
    const identity = ALL_ENTRIES.find((e) => e.id === "skairova-identity");
    if (identity && !top.includes(identity)) top.unshift(identity);
  }
  // Always include contact if the question sounds like it wants to reach out
  const wantsContact = /contact|email|reach|hire|hiring|available|open to|role|opportunit/i.test(rawQuery);
  if (wantsContact && !top.find((e) => e.id === "contact")) {
    top.push(ALL_ENTRIES.find((e) => e.id === "contact")!);
  }
  // Fallback: profile if nothing matched
  if (top.length === 0) top.push(ALL_ENTRIES.find((e) => e.id === "profile")!);
  return top.slice(0, k + 2);
}


/* ---------------- server function ---------------- */
export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({ question: z.string().trim().min(1).max(500) }).parse(data),
  )
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("AI is not configured.");

    const question = data.question.trim();
    const matches = retrieve(question, 5);
    const contextBlock = matches
      .map((m) => `[${m.title}]\n${JSON.stringify(m.content, null, 2)}`)
      .join("\n\n");

    const userMessage = `KNOWLEDGE CONTEXT (only source of truth about Syed):\n\n${contextBlock}\n\n---\n\nQUESTION: ${question}`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": key,
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        max_tokens: 900,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMessage },
        ],
      }),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      if (res.status === 429) throw new Error("Too many requests — please slow down.");
      if (res.status === 402) throw new Error("AI credits exhausted — please try again later.");
      console.error("AI gateway error", res.status, text);
      throw new Error("Assistant is unavailable right now.");
    }

    const json = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const answer = json.choices?.[0]?.message?.content?.trim() ?? "";
    if (!answer) throw new Error("No response from assistant.");

    return { answer, sources: matches.map((m) => m.title) };
  });
