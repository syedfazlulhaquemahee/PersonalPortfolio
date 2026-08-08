// knowledge-base.ts
// Enhanced KB for the portfolio AI assistant.

export const kb = {
  profile: {
    name: "Syed Fazlul Haque Mahee",
    shortName: "Syed Mahee",
    location: "Queens, NY",
    education:
      "BSc Computer Science (Software Engineering), Adelphi University, graduated May 2026",
    positioning:
      "Full-stack software engineer and founder building AI-integrated products, with a background spanning IT systems support, enterprise operations platforms, and AI/LLM integration.",
    workingStyle:
      "Enjoys taking ownership of projects from idea to deployment; works well independently and collaboratively. Iterates quickly, values clean and maintainable solutions, and focuses on solving practical problems with measurable impact for users.",
    keyStrength:
      "Connects technical implementation with end-user experience — doesn't just write code, but thinks about how the overall product solves real problems and how engineering decisions affect usability and business goals.",
    growthFocus:
      "Actively working to become a stronger software architect by continuously improving system design, scalability, and distributed systems knowledge.",
    motivation:
      "Motivated by building software that helps people make better decisions with less effort — this is what originally drew him toward AI and full-stack engineering. Enjoys working across the entire product lifecycle: identifying a problem, designing a solution, building it, and improving it based on feedback.",
    careerDirection:
      "Over the next 2–3 years, aims to keep growing as a software engineer while contributing to products used at scale, with a long-term goal of building impactful technology that reaches millions of users and simplifies complex decisions for people.",
  },

  strengths: [
    "Ships end to end — has taken multiple products from idea through architecture, build, and deployment on his own.",
    "AI/LLM integration — practical experience wiring LLMs into real product features (natural-language search, chatbots, a RAG assistant).",
    "Connects engineering to user and business outcomes, not just code.",
    "Fast, ownership-driven iteration; comfortable being the person accountable for a system's health.",
    "Full-stack range plus IT systems depth — bridges software engineering and infrastructure.",
  ],

  growthAreas: [
    "Building depth in large-scale, distributed production systems (his current, self-directed growth focus).",
    "Deepening formal testing, observability, and reliability practices at scale.",
    "As a 2026 new grad, adding years of experience working within a larger established engineering team — something he's actively seeking.",
  ],

  availability: {
    status:
      "Actively looking for full-time opportunities where he can contribute immediately while continuing to grow as an engineer.",
    targetRoles: [
      "Software Engineer",
      "Full-Stack Engineer",
      "Backend Engineer",
      "AI/ML Engineer",
      "hybrid technical roles combining software engineering with IT infrastructure, systems, or product development",
    ],
    locationPreference:
      "Open to remote, hybrid, or onsite roles. Willing to relocate for the right opportunity.",
    startDate: "Available to start immediately.",
  },

  compensationPolicy: {
    instruction:
      "Do not discuss or estimate salary/compensation figures. If asked, respond that Syed prefers to discuss compensation directly with the hiring team once there's a good mutual fit for the role, and suggest they reach out via email or LinkedIn.",
  },

  // Reverse-chronological: ongoing roles first (newest start), then ended roles
  // by end date. The Experience section renders this order as-is.
  experience: [
    {
      role: "IT Support Specialist",
      company: "Clarion Hotel",
      location: "Ronkonkoma, NY",
      dates: "June 2026 – Present",
      details: [
        "Administers and supports the Choice Advantage Property Management System (PMS) for a 290-room hotel, ensuring reliable daily operations across front desk, housekeeping, and reservations.",
        "Resolves 20–30+ weekly PMS, reservation, and software-related issues, minimizing operational disruptions.",
        "Trained and supports 30+ hotel employees on PMS functionality, reservation management, and best practices.",
        "Generates operational reports covering occupancy, room inventory, arrivals/departures, and performance metrics.",
        "Analyzes occupancy, ADR, and room inventory data to support revenue management decisions.",
      ],
      // Pulled from the details above so the numbers can be scanned, not read.
      metrics: [
        { value: "290", label: "Rooms supported" },
        { value: "20–30+", label: "Weekly issues resolved" },
        { value: "30+", label: "Staff trained" },
      ],
    },
    {
      role: "Software Engineer",
      company: "Skairova",
      location: "New York",
      dates: "Jan 2025 – Present",
      details: [
        "Architected and developed a full-stack AI-powered flight booking platform from the ground up.",
        "Engineered a natural language search engine converting conversational travel requests into structured flight search queries.",
        "Integrated 5+ travel and payment APIs for real-time flight search, pricing, booking, traveler validation, and ancillary services.",
        "Led the end-to-end SDLC: architecture, backend/frontend engineering, API design, testing, CI/CD, deployment, performance optimization.",
        "Secured $25,000 in angel investment; owns product roadmap, technical architecture, and go-to-market strategy while managing investor relations.",
      ],
      metrics: [
        { value: "$25K", label: "Angel investment raised" },
        { value: "5+", label: "Travel & payment APIs" },
        { value: "100%", label: "SDLC ownership" },
      ],
    },
    {
      role: "Technologist",
      company: "Adelphi University",
      location: "Garden City, NY",
      dates: "May 2025 – May 2026",
      details: [
        "Supported faculty and staff in adopting enterprise educational technologies including Moodle, Panopto, Zoom, and AI-powered learning platforms.",
        "Resolved complex technical issues involving learning management systems (LMS), lecture capture, authentication, and virtual learning environments.",
        "Developed and enhanced Adele, Adelphi University's AI chatbot, improving AI-assisted support capabilities and optimizing the overall experience for students and faculty.",
        "Produced technical documentation, knowledge-base articles, and faculty training materials to accelerate technology adoption.",
      ],
      metrics: [
        { value: "1,000+", label: "Faculty & staff supported" },
        { value: "4+", label: "Enterprise platforms" },
        { value: "Adele", label: "AI chatbot developed" },
      ],
    },
    {
      role: "Academic Supervisor & CS Tutor",
      company: "Bridges to Adelphi",
      location: "Garden City, NY",
      dates: "Jan 2025 – May 2026",
      details: [
        "Mentored 30+ neurodiverse Computer Science students while supervising 10 peer coaches.",
        "Developed an automated report management system that monitored email submissions, organized reports, and streamlined the review process, reducing administrative workload.",
        "Managed and reviewed 100+ weekly coaching reports, ensuring quality, consistency, and timely program operations.",
      ],
      metrics: [
        { value: "30+", label: "Students mentored" },
        { value: "10", label: "Peer coaches supervised" },
        { value: "100+", label: "Weekly reports reviewed" },
      ],
    },
  ],

  projects: [
    {
      name: "Skairova",
      status:
        "Currently in active development and pre-launch — continuing to refine the product, expand functionality, and prepare for public release.",
      description:
        "An AI-powered flight booking platform. Rather than just displaying flights, it helps users discover and compare travel options using natural language and AI-assisted recommendations.",
      problem:
        "Traditional flight search forces users through rigid filters and fragmented results, making it tedious to discover and compare good travel options.",
      approach:
        "Let users describe trips in plain language, translate that into structured search parameters with an LLM, coordinate multiple backend travel/payment services, and present intuitive, comparable results.",
      keyDecisions: [
        "Chose an LLM-driven natural-language interface over traditional filter-only search to lower friction.",
        "Integrated established third-party travel and payment APIs rather than rebuilding those capabilities from scratch.",
      ],
      hardestTechnicalProblem:
        "Designing a system that translates conversational user requests into structured flight search parameters, while coordinating multiple backend services and presenting results in an intuitive way. Building reliable booking workflows and a seamless end-to-end user experience were also significant challenges.",
      impact:
        "Secured $25,000 in angel investment; integrated 5+ travel and payment APIs; full ownership of the SDLC end to end.",
      tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "LLM APIs", "AWS"],
      highlights: [
        "Secured $25,000 in angel investment",
        "5+ integrated travel and payment APIs",
        "Full ownership of SDLC end to end",
      ],
      link: "skairova.com",
    },
    {
      name: "Warehouse OS",
      status:
        "Built for a large retail distribution business to modernize inventory and warehouse operations.",
      description:
        "A software platform designed and developed to unify inventory management, warehouse operations, barcode workflows, purchasing, reporting, and analytics — with a focus on operational efficiency and scalability.",
      problem:
        "A large retail distribution business ran inventory and warehouse operations across many stores without a unified, modern system, making efficiency and visibility hard at scale.",
      approach:
        "Designed and built a single platform unifying inventory, barcode workflows, purchasing, reporting, and analytics, with AI-driven recommendations surfaced by business impact.",
      roleOnProject:
        "Responsible for the overall system architecture, product design, and full-stack development.",
      keyDecisions: [
        "Surfaced AI-driven operational recommendations ranked by business impact and confidence, so users act on what matters most.",
      ],
      impact:
        "Manages 15,000+ active SKUs across 100+ retail stores with real-time inventory value, order fill rate, and warehouse efficiency tracking.",
      tech: ["React", "Node.js", "PostgreSQL", "REST APIs"],
      highlights: [
        "Manages 15,000+ active SKUs across 100+ retail stores",
        "Real-time inventory value, order fill rate, and warehouse efficiency tracking",
        "AI-driven operational recommendations prioritized by business impact and confidence",
      ],
      link: "https://warehouse-operating-system-prototyp.vercel.app/",
    },
    {
      name: "Adele (Adelphi University AI Chatbot)",
      description:
        "Enhanced Adelphi University's AI chatbot, improving its AI-assisted support capabilities and optimizing the experience for students and faculty — alongside broader support of enterprise educational technologies across the university.",
      impact: "Improved AI-assisted support workflows for students and faculty.",
      tech: ["LLM APIs", "JavaScript"],
      highlights: [],
    },
  ],

  skills: {
    Languages: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "C++",
      "Kotlin",
      "C",
      "SQL",
      "Bash",
      "PowerShell",
    ],
    "Frameworks & Web": [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "HTML/CSS",
      "Tailwind CSS",
      "REST APIs",
      "GraphQL",
    ],
    Databases: ["PostgreSQL", "MongoDB", "MySQL", "Redis"],
    "Cloud & DevOps": ["AWS", "Docker", "Kubernetes", "Git", "GitHub Actions", "CI/CD", "Linux"],
    "AI / LLM Integration": [
      "OpenAI API",
      "Anthropic Claude API",
      "Gemini",
      "LangChain",
      "RAG",
      "Hugging Face",
    ],
    "IT Support & Systems": [
      "Jira Service Management",
      "ServiceNow",
      "Microsoft 365",
      "Active Directory",
      "Azure AD / Entra ID",
      "Intune",
      "Group Policy",
      "RDP",
      "PMS Administration",
    ],
    Networking: ["TCP/IP", "DNS", "DHCP", "VPN", "Wi-Fi Troubleshooting"],
    "Endpoint & OS": [
      "Windows",
      "macOS",
      "Linux",
      "MDM",
      "Imaging & Deployment",
      "Hardware Troubleshooting",
    ],
    "Practices & Tools": ["Agile/Scrum", "Unit Testing (Jest)", "Postman", "Jira"],
  },

  faq: [
    {
      q: "What kind of role is Syed looking for?",
      a: "Full-time software engineering roles — software engineer, full-stack, backend, or AI/ML — as well as hybrid technical roles combining engineering with IT systems. He's open to remote, hybrid, or onsite, is willing to relocate, and can start immediately.",
    },
    {
      q: "Will he leave to work on his startup, Skairova, full-time?",
      a: "Skairova is a project he's proud of and continues to build, but he's actively seeking a full-time engineering role where he can grow on a strong team and contribute immediately. He treats it as evidence of what he can ship end to end, not as a reason he'd be short-term — he's committed to the role he takes on.",
    },
    {
      q: "Is he stronger at frontend or backend?",
      a: "He's genuinely full-stack and comfortable across both, with a particular pull toward backend, system design, and AI integration. He likes owning features end to end rather than staying on one side of the stack.",
    },
    {
      q: "What's his AI/LLM experience?",
      a: "Hands-on and practical: he built Skairova's natural-language flight search with LLMs, enhanced Adelphi's Adele support chatbot, integrated OpenAI, Gemini, and Anthropic APIs, and built the RAG-based assistant you're using right now.",
    },
    {
      q: "He's a 2026 new grad — why should we hire him?",
      a: "Because he's already done the work most new grads haven't: shipped full products end to end (Skairova, Warehouse OS), raised $25K in funding, and mentored 30+ students. That's real ownership and delivery beyond coursework.",
    },
    {
      q: "What is he currently learning or working to improve?",
      a: "System design, scalability, and distributed systems — he's honest that, as an early-career engineer, deepening large-scale production experience is his main growth area, and he's actively seeking a team where he can do that.",
    },
    {
      q: "How can I get in touch?",
      a: "By email at mahisyed077@gmail.com or via LinkedIn (linkedin.com/in/syedmahee).",
    },
  ],

  jdFit: {
    instruction:
      "If the visitor pastes a job description, produce a concise, honest fit analysis using ONLY the information in this knowledge base: (1) Strong matches — specific skills, projects, or experience that align, each with a one-line reason grounded in his real background; (2) Relevant experience to highlight; (3) Honest gaps — briefly and constructively. Never invent skills, tools, certifications, years of experience, or metrics. If a hard requirement is clearly missing (e.g., a specific certification, a set number of years, or a security clearance), say so plainly and suggest discussing it directly. Keep the tone credible, self-aware, and professional — informative, not salesy. Do not discuss compensation.",
  },

  workingWithMe: {
    summary:
      "Takes ownership, communicates clearly, and iterates quickly. Comfortable being the person accountable for a system, and equally happy collaborating within a team. Cares about clean, maintainable solutions and about how engineering choices affect real users.",
    values: [
      "Ownership",
      "Practical impact over complexity",
      "Clear communication",
      "Continuous learning",
    ],
  },

  continuousLearning:
    "Beyond his Computer Science degree, Syed continuously learns by building real-world projects — exploring AI technologies, modern web development, backend systems, cloud deployment, and software architecture.",

  education: {
    degree: "BSc Computer Science (Software Engineering)",
    school: "Adelphi University",
    location: "Garden City, NY",
    dates: "Aug 2022 – May 2026",
    honors: "Dean's List (multiple semesters)",
    leadership: "Secretary, Association for Computing Machinery (ACM), Adelphi University Chapter",
  },

  contact: {
    email: "mahisyed077@gmail.com",
    linkedin: "linkedin.com/in/syedmahee",
    github: "github.com/syedfazlulhaquemahee",
    site: "skairova.com",
  },

  offLimits: {
    topics: [
      "compensation/salary figures",
      "private financial information",
      "personal/private matters unrelated to his professional background",
    ],
    instruction:
      "If asked about any off-limits topic, politely decline and redirect to what you can help with — his technical experience, projects, engineering approach, and professional qualifications. For compensation specifically, direct them to contact Syed directly via email or LinkedIn to discuss once there's mutual fit.",
  },

  // ---------------------------------------------------------------
  // Deep-dive knowledge for Skairova (v1.0). Used by the assistant to
  // answer detailed product / architecture / decision questions.
  // ---------------------------------------------------------------
  skairova: {
    version: "1.0",
    identity: {
      what: "Skairova is an AI-first travel platform that lets users search for flights using natural language instead of traditional booking forms. Instead of filling in departure airport, destination, dates, passengers, and cabin class, the user simply describes the trip; AI interprets the request, extracts structured travel parameters, and runs a real-time search against airline APIs.",
      elevatorPitch:
        "Skairova combines conversational AI with modern travel technology so booking feels like talking to an experienced travel consultant rather than filling out a complicated form.",
      status: "Active development (pre-launch).",
      role: ["Lead Software Engineer", "Product Designer", "System Architect"],
      builtBy: "Designed and engineered by Syed Fazlul Haque Mahee.",
      openSource: false,
      biggestProject:
        "Yes — Skairova is the largest and most technically ambitious software project he has built.",
    },
    mission:
      'Travel booking has barely changed in twenty years: most sites require long forms before showing any results. People think in sentences instead — "I need the cheapest flight from New York to London next month", "I want to visit Japan during cherry blossom season", "Find business class flights under $2,000". Skairova removes that friction and lets people search the way they naturally think.',
    vision:
      "Become an AI-powered travel ecosystem where users plan, book, and manage every part of a trip through intelligent conversation — flights, hotels, vacation packages, study abroad, visa assistance, airport transfers, activities, travel insurance, personalized recommendations, and complete AI trip planning.",
    problem:
      "Traditional travel sites force users to manually supply origin, destination, dates, passengers, cabin, trip type, flexible-date options, and filters before seeing anything. Most users just want to describe the trip.",
    solution:
      "Replace forms with conversation: the user describes the trip, the AI extracts structured travel information, validated parameters are sent to airline APIs, and real-time results come back.",
    features: {
      aiFlightSearch:
        'A user types something like "I want to fly from JFK to London next Friday" and the AI extracts departure airport, destination, departure date, return date, passengers, cabin, budget, trip type, flexibility, airline preferences, and additional notes.',
      manualSearch: "Users who prefer traditional booking can still search with forms.",
      realTimeResults:
        "Live airline inventory, showing price, duration, stops, airline, aircraft, departure, arrival, fare conditions, cabin, and baggage.",
      flexibleSearch: [
        "Cheapest month",
        "Flexible week",
        "Weekend trips",
        "Lowest fare",
        "Price comparisons",
      ],
      responsive: "Works across desktop, tablet, and mobile.",
      darkMode: "Supports light and dark themes.",
    },
    userJourney: [
      "User opens Skairova and types a travel request.",
      "AI analyzes the request and identifies missing information.",
      "Follow-up questions are asked if necessary.",
      "Structured search parameters are generated.",
      "The flight API is queried and results are displayed.",
      "User selects a flight and the booking process begins.",
    ],
    architecture: {
      frontend: [
        "User interface",
        "Search experience",
        "State management",
        "Booking flow",
        "Results display",
        "Authentication UI",
        "Theme management",
        "Responsive design",
      ],
      backend: [
        "Business logic",
        "Authentication",
        "API integration",
        "Booking logic",
        "AI processing",
        "Validation",
        "Caching",
        "Error handling",
        "Logging",
      ],
      database: [
        "Users",
        "Sessions",
        "Saved searches",
        "Preferences",
        "Trip history",
        "Authentication data",
        "Application settings",
      ],
      aiLayer: [
        "Intent detection",
        "Entity extraction",
        "Prompt processing",
        "Conversation management",
        "Validation",
        "Error recovery",
        "Parameter completion",
        "Follow-up questions",
        "Natural language understanding",
      ],
      travelApiLayer: [
        "Real-time flight search",
        "Pricing",
        "Availability",
        "Booking capability",
        "Fare rules",
      ],
    },
    stack: {
      frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["Python", "Flask"],
      database: ["Supabase PostgreSQL"],
      auth: ["Supabase Auth"],
      ai: ["Google Gemini API"],
      travelApi: ["Duffel API"],
      deployment: ["Docker", "Cloud hosting", "Vercel (frontend)"],
    },
    techRationale: {
      React:
        "Reusable components, fast rendering, and a strong developer experience for interactive UIs.",
      "Next.js": "Better routing, performance, SEO, and server-side rendering.",
      Flask:
        "Lightweight and flexible, well suited to an API-first service; keeps the backend focused on AI processing and business logic without framework overhead. Chosen over Django because the project is primarily an API service.",
      Python: "Strong AI libraries, good API support, and rapid development speed.",
      Supabase: "PostgreSQL, auth, storage, and realtime in one open-source platform.",
      PostgreSQL:
        "Relational consistency, strong indexing, scalability, and mature tooling. Chosen over MongoDB because travel data (users, bookings, flights, payments, itineraries) is highly relational and transactional.",
      Duffel:
        "A modern travel API with a much cleaner developer experience than traditional airline systems.",
      Gemini:
        "High-quality natural language understanding capable of extracting structured travel information from conversational requests. ChatGPT/OpenAI is not used for this product.",
    },
    engineeringChallenges: {
      naturalLanguageUnderstanding:
        'Users describe trips in unlimited ways ("I want somewhere warm", "anywhere under $400", "fly next Friday"), so the AI has to interpret genuinely ambiguous requests.',
      missingInformation:
        'Users omit details — "I want to visit Japan" — so the system detects missing fields and asks targeted follow-up questions.',
      dateParsing:
        'Converting "next Friday", "Christmas", "summer break", or "next month" into valid travel dates.',
      airportResolution:
        'Users say "New York" rather than JFK / LGA / EWR, so the system resolves cities to the right airports.',
      validation: [
        "Future dates",
        "Valid airport codes",
        "Logical return dates",
        "Passenger limits",
        "Cabin types",
        "Trip types",
      ],
      errorRecovery: [
        "No flights",
        "Invalid cities",
        "API errors",
        "Rate limits",
        "Incomplete requests",
        "Network failures",
      ],
      performance: [
        "Fast responses",
        "Minimal clicks",
        "Responsive interface",
        "Efficient API requests",
      ],
      hardest:
        "Understanding unrestricted human language and converting it reliably into structured flight search parameters.",
    },
    designPrinciples: [
      "AI first",
      "Simple",
      "Fast",
      "Accessible",
      "Responsive",
      "Modern",
      "Minimal friction",
    ],
    businessModel: [
      "Flight commissions",
      "Hotel bookings",
      "Affiliate partnerships",
      "Travel insurance",
      "Visa services",
      "Study abroad services",
      "Premium features",
      "Future enterprise services",
    ],
    security: [
      "Authentication uses Supabase Auth.",
      "Sensitive operations happen on the backend.",
      "Secrets and API keys are never exposed to clients.",
      "Input validation runs before processing requests.",
      "Server-side authorization protects protected resources.",
    ],
    scalability: [
      "Redis caching",
      "CDN",
      "Horizontal scaling",
      "Microservices",
      "Background workers",
      "Queue processing",
      "Load balancing",
      "Database optimization",
      "Monitoring",
      "Analytics",
    ],
    roadmap: [
      "Hotels",
      "Vacation packages",
      "AI travel planner",
      "Visa assistance",
      "Study abroad platform",
      "Price prediction",
      "Travel recommendations",
      "Loyalty programs",
      "Voice search",
      "Collaborative trip planning",
      "Offline itineraries",
      "Travel notifications",
    ],
    lessonsLearned: [
      "Simple user experiences often require sophisticated backend systems.",
      "Natural language processing must handle ambiguity gracefully.",
      "Validation is as important as AI interpretation.",
      "Good architecture separates presentation, business logic, and external integrations.",
      "Building with scalability in mind reduces future technical debt.",
    ],
    personalContribution:
      "Product strategy, UI/UX, frontend architecture, backend development, AI integration, system architecture, API integration, authentication, database design, and overall engineering.",
    faq: [
      {
        q: "Does the AI actually book flights?",
        a: "The AI helps users search and discover flights. Booking happens through integrated travel services.",
      },
      { q: "Is ChatGPT used?", a: "No — the AI functionality runs on Google's Gemini API." },
      {
        q: "Is the project production ready?",
        a: "The architecture is designed with production practices in mind. Development continues as more features and integrations are added before a full public launch.",
      },
      {
        q: "What makes Skairova different?",
        a: "Instead of making users adapt to software, Skairova adapts to the way humans naturally communicate.",
      },
      {
        q: "What would you improve next?",
        a: "More AI planning features, hotel booking, caching improvements, expanded travel services, better personalization, and advanced recommendation systems.",
      },
      {
        q: "How would you scale it?",
        a: "Distributed services, Redis caching, background workers, CDN delivery, database optimization, monitoring, horizontal scaling, and queue-based processing.",
      },
    ],
    answeringInstruction:
      "When answering Skairova questions: answer confidently from this document only; if something isn't documented, say so rather than inventing it. Prioritize engineering explanations over marketing language, and explain design decisions with reasoning and trade-offs rather than just naming technologies. Clearly separate planned/roadmap features from what exists today. Never fabricate metrics, user counts, funding, or deployment details beyond what is documented.",
  },
} as const;
