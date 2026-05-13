// Edit this file to update your portfolio content.
// Most sections of the site read from here so you only edit one place.

export const profile = {
  name: "Javeria Pervaiz",
  title: "AI Engineer",
  experience: "1 year as AI Engineer @ Inflectiv — building agentic AI systems",
  tagline:
    "Generative AI Engineer building production agentic systems and multi-LLM pipelines. Shipped streaming tool-use agents on the Anthropic Messages API, a 5-model consensus contract analyzer, and 5-method blockchain authentication across Sui, EVM, and Dogecoin. Comfortable across the full stack — FastAPI, Next.js, SSE streaming, and Web3.",
  location: "Lahore, Pakistan",
  email: "javeria.pq@gmail.com",
  phone: "+92 321 4614068",
  // Drop a pixel-art or square portrait into /public/portrait.png
  // and set portraitUrl to "/portrait.png". If null, the photocard placeholder shows.
  portraitUrl: null as string | null,
  links: {
    github: "https://github.com/ArtyFowl20",
    githubWork: "https://github.com/javeriapervaiz-debug",
    linkedin: "https://www.linkedin.com/in/javeria-pervaiz-95b7a62b6/",
    resume: "/resume.pdf",
  },
};

export type ProjectStat = {
  label: string;
  value: string;
};

export type Project = {
  title: string;
  role?: string;
  blurb: string;
  // Up to 3 game-card style stats shown in the stat strip on each card.
  stats?: ProjectStat[];
  stack: string[];
  liveUrl?: string;
  // Additional live links (e.g. a related app or sub-product). Rendered as
  // smaller buttons next to the primary "VISIT SITE" button.
  extraLinks?: Array<{ label: string; url: string }>;
  repoUrl?: string;
  status?: "live" | "in-progress" | "archived";
  // To enable a screenshot slot on the project card, set imageUrl to either
  // null (shows a placeholder) or a path like "/screenshots/dogentic.png".
  // Drop the image into /public/screenshots/.
  // If imageUrl is omitted entirely, no screenshot panel is rendered.
  imageUrl?: string | null;
  imageAlt?: string;
};

// FEATURED WORK — your live, production projects.
export const featuredWork: Project[] = [
  {
    title: "Dogentic",
    role: "AI Engineer @ Inflectiv (Big Immersive) · 2025 – present",
    blurb:
      "Multi-tenant AI-agent SaaS with Web3-native authentication. I built the agent layer end-to-end on top of the Inflectiv platform.",
    stats: [
      { label: "AUTH", value: "5 METHODS" },
      { label: "BILLING", value: "STRIPE + CREDITS" },
      { label: "DETECTION", value: "11 LANGS" },
    ],
    stack: [
      "TypeScript",
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Sui Move",
      "Solidity",
      "Stripe",
      "Alembic",
      "Playwright",
    ],
    liveUrl: "https://dogentic.ai/",
    extraLinks: [{ label: "Inflectiv App", url: "https://app.inflectiv.ai/" }],
    status: "live",
    imageUrl: "/screenshots/dogentic.png",
    imageAlt: "Dogentic homepage screenshot",
  },
  {
    title: "WithControl",
    role: "AI Engineer @ Big Immersive · 2025 – present",
    blurb:
      "AI sales coach that delivers real-time guidance and live agentic strategy during high-stakes meetings.",
    stats: [
      { label: "AGENT LOOP", value: "SSE STREAMING" },
      { label: "MIGRATION", value: "OPENAI → ANTHROPIC" },
      { label: "LLM CALLS", value: "10 → 3" },
    ],
    stack: [
      "TypeScript",
      "Anthropic SDK",
      "OpenRouter",
      "SSE",
      "Prisma",
      "Tavily",
      "Perplexity",
      "Grok",
    ],
    liveUrl: "https://withcontrol.app/",
    status: "live",
    imageUrl: "/screenshots/withcontrol.png",
    imageAlt: "WithControl screenshot",
  },
  {
    title: "Graysen",
    role: "AI Engineer @ Big Immersive · 2025 – present",
    blurb:
      "Multi-LLM legal contract analyzer for UAE law — instant clarity, risk alerts, and plain-English explanations for what you are signing.",
    stats: [
      { label: "CONSENSUS", value: "5 LLMs" },
      { label: "SCORING", value: "DETERMINISTIC" },
      { label: "CONFIDENCE GATE", value: "≥ 0.80" },
    ],
    stack: [
      "TypeScript",
      "OpenRouter",
      "Claude Sonnet 4",
      "DeepSeek",
      "Qwen",
      "Kimi K2",
      "Perplexity Sonar",
      "AbortController",
    ],
    liveUrl: "https://demo.graysen.ai/",
    status: "live",
    imageUrl: "/screenshots/graysen.png",
    imageAlt: "Graysen screenshot",
  },
];

// FINAL YEAR PROJECT
export const finalYearProject: Project = {
  title: "SceneFake",
  role: "Final Year Project — FAST National University (BS Data Science)",
  blurb:
    "Audio deepfake detection platform that combines deep learning with a full-stack web app. Research paper in preparation.",
  stats: [
    { label: "MODEL", value: "RESNET + AST" },
    { label: "DATASET", value: "GAN-AUGMENTED" },
    { label: "STACK", value: "MERN" },
  ],
  stack: ["Python", "PyTorch", "ResNet", "AST Transformers", "GANs", "MERN"],
  repoUrl: "https://github.com/ArtyFowl20/scenefake",
  imageUrl: null,
  imageAlt: "SceneFake platform screenshot",
};

// PERSONAL AI PROJECTS — add as you build them.
export const personalProjects: Project[] = [
  // {
  //   title: "Example Project",
  //   blurb: "Short description.",
  //   stats: [
  //     { label: "STAT", value: "VALUE" },
  //   ],
  //   stack: ["..."],
  //   repoUrl: "https://github.com/...",
  // },
];

// SIDE PROJECTS — game dev and other curiosity work.
// Kept compact so it doesn't dilute the AI Engineer focus.
export const sideProjects: Project[] = [
  {
    title: "TODO: Game name",
    blurb: "TODO: one short line — genre, tech, what you built.",
    stack: ["TODO"],
    repoUrl: "https://github.com/your-handle/...",
  },
];
