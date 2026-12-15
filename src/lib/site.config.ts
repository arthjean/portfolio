// Portfolio configuration
export const siteConfig = {
  name: "Arthur Jean",
  handle: "arthurjean.com",
  role: "Software engineer",
  pitch: "I build developer tools for the new way of coding.",
  location: "Remote · France",
  /** Where Arthur lives, for the Person entity: it tells him apart from the
      other people named Arthur Jean (and the actress Jean Arthur). */
  city: "Nantes",
  countryCode: "FR",
  language: "en",
  locale: "en_US",
  title: "Arthur Jean, software engineer | Tools for AI coding agents",
  description:
    "Software engineer in Nantes, France, building open-source developer tools. Paneflow is the first: a modern multiplexer, built for you and your agents.",
  url: "https://arthurjean.com",
  ogImage: "/og-image.png",
  ogImageAlt:
    "Arthur Jean, developer tools for AI coding agents and agentic workflows",
  profileImage: "/images/arthur-jean.jpg",
  profileImageAlt: "Portrait of Arthur Jean",
  lastModified: "2026-12-14",
  keywords: [
    "developer tools",
    "AI coding agents",
    "coding agent workflows",
    "Paneflow",
    "computer use MCP",
    "Rust developer",
    "Zig developer",
    "Next.js developer",
    "Claude Code workflows",
    "MCP",
    "agentic workflows",
    "open source dev tools",
  ],
  links: {
    email: "arthur.jean@strivex.fr",
    linkedin: "https://www.linkedin.com/in/arthur-jean-401b56239/",
    github: "https://github.com/arthjean",
    x: "https://x.com/arthurjdev",
    mastodon: "https://mastodon.social/@arthurjdev",
    devto: "https://dev.to/arthurj-dev",
    crates: "https://crates.io/users/arthjean",
    cal: "https://cal.com/arthurjean/30min",
  },
  navLinks: [
    { href: "#projects", label: "Projects" },
    { href: "#clients", label: "Clients" },
    { href: "#value", label: "Approach" },
    { href: "#journey", label: "Journey" },
    { href: "#faq", label: "FAQ" },
  ],
};

// Current stack (pill tags)
export const stack = [
  "Rust",
  "Zig",
  "Next.js",
  "Python",
  "Tauri",
  "TypeScript",
  "Claude Code",
  "MCP",
  "RAG",
];

// Main stack - languages and frameworks (legacy, kept for compatibility)
export const mainStack = [
  { name: "Rust", category: "Language" },
  { name: "Zig", category: "Language" },
  { name: "Next.js", category: "Framework" },
  { name: "Python", category: "Language" },
  { name: "Tauri", category: "Desktop" },
  { name: "TypeScript", category: "Language" },
  { name: "Claude Code", category: "AI Assistant" },
];

// Tools and services (legacy)
export const devTools = [
  { name: "Claude Code", category: "AI Assistant" },
  { name: "Cursor", category: "IDE" },
  { name: "Hugging Face", category: "AI Platform" },
  { name: "Ollama", category: "Local LLM" },
  { name: "vLLM", category: "Inference" },
  { name: "Vercel", category: "Hosting" },
  { name: "Drizzle", category: "ORM" },
  { name: "Stripe", category: "Payment" },
  { name: "Neon", category: "Database" },
  { name: "Clerk", category: "Auth" },
  { name: "Cloudflare", category: "CDN" },
];

// AI skills
export const aiSkills = [
  {
    name: "Multi-agent orchestration",
    description:
      "Specialized agent systems with self-reflection, dynamic planning, and parallel execution for complex tasks",
  },
  {
    name: "Advanced RAG",
    description:
      "Retrieval-Augmented Generation with contextual reranking, semantic chunking, and multi-source enrichment",
  },
  {
    name: "LLM Engineering",
    description:
      "Advanced prompt engineering, fine-tuning, model evaluation, and inference pipeline optimization",
  },
  {
    name: "MCP integration",
    description:
      "Model Context Protocol for connecting LLMs to external tools, APIs, and real-time data sources",
  },
  {
    name: "Agentic Workflows",
    description:
      "Autonomous workflows with tool use, function calling, and intelligent feedback loops",
  },
  {
    name: "Computer Use & Browser Automation",
    description:
      "Agents that can interact with GUIs, browsers, and desktop apps autonomously",
  },
];

// Solo projects
export interface Project {
  title: string;
  description: string;
  /** One line for the home list, where the row has room for about 50
      characters beside the badge. */
  tagline: string;
  /** Where or how it runs, shown as a pill at the end of the row. */
  badge: string;
  tags: string[];
  url: string | null;
  meta: string;
  /** Mark shown on the project card; a variant for dark mode when the light
      one would disappear against a dark surface. Without one, the card sets
      the name as a typographic mark. */
  logo?: { src: string; darkSrc?: string };
  /** Text mark for a project whose logo is a string of characters, shown
      exactly as the project prints it. Takes precedence over `logo`. */
  wordmark?: string;
  /** Spans the full row of the grid: the one project the page leads with. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Paneflow",
    tagline: "A modern multiplexer for you and your agents.",
    badge: "Desktop",
    description:
      "A modern multiplexer, built for you and your agents, on Mac, Windows, and Linux.",
    tags: ["Dev Tool", "Rust", "GPU"],
    url: "https://paneflow.dev",
    meta: "2025, Open source",
    logo: { src: "/images/projects/paneflow-mesh-glass.png" },
    featured: true,
  },
  {
    title: "Kori",
    tagline: "Unofficial Linux control for NZXT Kraken and RGB.",
    badge: "Linux",
    description:
      "Native Linux control for NZXT Kraken and RGB hardware. Rust and GPUI, local-only, no browser runtime. Unofficial.",
    tags: ["Desktop App", "Rust", "Linux"],
    url: "https://kori.arthurjean.com",
    meta: "2026, Open source",
    logo: { src: "/images/projects/kori-kanji.png" },
  },
  {
    title: "neo-compute",
    tagline: "Computer use for Claude Code on Windows 11.",
    badge: "MCP",
    description:
      "Computer use for Claude Code on Windows 11. One Zig binary, no network.",
    tags: ["MCP", "Zig", "AI Agents"],
    url: "https://github.com/arthjean/neo-compute",
    meta: "2026, Open source",
    logo: { src: "/images/projects/neo-compute.svg" },
  },
  {
    title: "Rust Doctor",
    tagline: "Your agent writes bad Rust. This catches it.",
    badge: "CLI",
    description: "Your agent writes bad Rust. This catches it.",
    tags: ["Dev Tool", "Rust", "MCP"],
    url: "https://rust-doctor.vercel.app",
    meta: "2025, Open source",
    logo: { src: "/images/projects/rust-doctor-trim.png" },
  },
  {
    title: "Mistral Vibe RS",
    tagline: "Mistral's coding agent, rebuilt from scratch in Rust.",
    badge: "CLI",
    description: "Mistral's coding agent, rebuilt from scratch in Rust.",
    tags: ["CLI", "Rust", "AI Agents"],
    url: "https://github.com/arthjean/mistral-vibe-rs",
    meta: "2026, Open source",
    logo: { src: "/images/projects/mistral-vibe-rs-trim.png" },
  },
  {
    title: "pf",
    tagline: "Tiny native coding agent in Zig.",
    badge: "CLI",
    description:
      "Tiny native coding agent in Zig. Any model, shell-like output, embeddable over ACP.",
    tags: ["CLI", "Zig", "AI Agents"],
    url: "https://github.com/arthjean/pf",
    meta: "2026, Open source",
    /* The mark pf prints at startup: U+1D491 (bold italic small p), then f. */
    wordmark: "\u{1D491}f",
  },
  {
    title: "Cerata",
    tagline: "Native Markdown editor with live preview.",
    badge: "Desktop",
    description:
      "Native Markdown editor with live preview. Rust and GPUI, plain files, no webview.",
    tags: ["Desktop App", "Rust", "Markdown"],
    url: "https://github.com/arthjean/cerata",
    meta: "2026, Open source",
    logo: { src: "/images/projects/cerata.png" },
  },
  {
    title: "Corpus Engineer",
    tagline: "Notes on how Paneflow works under the hood.",
    badge: "Web",
    description:
      "Long-form technical notes, in French, on how Paneflow works under the hood.",
    tags: ["Writing", "Next.js", "MDX"],
    url: "https://corpus-engineer.vercel.app",
    meta: "2026, Articles",
    logo: {
      src: "/images/projects/corpus-engineer-trim.svg",
      darkSrc: "/images/projects/corpus-engineer-dark-trim.svg",
    },
  },
  {
    title: "Crow Bot",
    tagline: "AI teammates with their own computer.",
    badge: "Desktop",
    description:
      "AI teammates with their own computer. They keep working when your laptop is closed.",
    tags: ["Desktop App", "Rust", "AI Agents"],
    url: "https://github.com/arthjean/crowbot",
    meta: "2026, Prototype",
    logo: { src: "/images/projects/crowbot-trim.png" },
  },
];

// Client work
export interface Client {
  title: string;
  description: string;
  url: string | null;
  year: string;
}

export const clients: Client[] = [
  {
    title: "Open Source Contributions",
    description:
      "Active contributor to Zed and other developer infrastructure projects.",
    url: "https://github.com/arthjean",
    year: "Ongoing",
  },
  {
    title: "Azuna",
    description: "Landing page for a real estate concierge service in Nice.",
    url: "https://azuna.pro",
    year: "2024",
  },
  {
    title: "Dress Night",
    description: "Evening dress e-commerce site with an admin panel.",
    url: "https://dress-night.com/",
    year: "2024",
  },
  {
    title: "Au Sommet de Chez Vous",
    description: "Landing page for a tree-care company in Brittany.",
    url: "https://ausommetdechezvous.bzh",
    year: "2023",
  },
];

// Approach / pillars
export interface ValuePillar {
  num: string;
  title: string;
  description: string;
}

export const valuePillars: ValuePillar[] = [
  {
    num: "01",
    title: "Product vision",
    description:
      "I start with the problem, the market, and the actual usage. Code comes after the product thesis, never before.",
  },
  {
    num: "02",
    title: "Workflow AI-native",
    description:
      "Claude Code, Codex, skills, subagents, MCP, and multi-agent workflows all serve one goal: shortening the idea-to-production loop.",
  },
  {
    num: "03",
    title: "Ship solo, end to end",
    description:
      "Architecture, product, interface, backend, infrastructure, deployment. One short loop, without coordination debt.",
  },
  {
    num: "04",
    title: "Open source and community",
    description:
      "I contribute, publish, and document. The tools have to be good enough to stand on their own outside the portfolio.",
  },
];

// Journey
export interface JourneyStep {
  period: string;
  title: string;
  description: string;
  current?: boolean;
}

export const journey: JourneyStep[] = [
  {
    period: "2023 - 2025",
    title: "Sole developer in a company",
    description:
      "Architecture, product, deployment: everything was on me. I had been using AI since GPT-3, two years before ChatGPT, and moved to Cursor as soon as it launched.",
  },
  {
    period: "2025",
    title: "Solopreneur",
    description:
      "I launched my own dev tools: Rust Doctor and Paneflow. Open-source contributor to Zed. Full shift to Cursor, then Claude Code.",
  },
  {
    period: "2026",
    title: "Expert AI Builder",
    description:
      "Deep Claude Code workflow: skills, subagents, multi-agent workflows, swarm mode, and MCP. Codex is part of the loop for PRDs and code review.",
    current: true,
  },
];

// Experience
export interface ExperienceRole {
  title: string;
  contract: string;
  period: string;
  /** The span the home list shows, in years: "2023 – 2025". */
  years: string;
  setup: string;
  highlights: string[];
}

export interface Experience {
  company: string;
  logo: "independent" | "strivex" | "avancial";
  /** Where the row links; none for a company whose site is gone. */
  url?: string;
  location: string;
  roles: ExperienceRole[];
}

export const experiences: Experience[] = [
  {
    company: "Independent",
    logo: "independent",
    url: "https://github.com/arthjean",
    location: "Nantes, France",
    roles: [
      {
        title: "Software Engineer, Open Source",
        contract: "Full-time",
        period: "2026 – Present",
        years: "2026 – Now",
        setup: "Remote",
        highlights: [
          "Paneflow: a native Rust and GPUI workspace for coding agents, shipped on Linux, macOS, and Windows.",
          "Cerata: a native Markdown editor with live preview, in Rust and GPUI, for Linux, macOS, and Windows.",
          "pf: a model-agnostic coding agent CLI in Zig, derived from Vercel's fx and embeddable over ACP.",
          "neo-compute: a single-binary Zig MCP server that gives Claude Code computer use on Windows 11.",
          "Open source: fixes for Zed, Vercel's fx, Mistral Vibe, and gitoxide.",
        ],
      },
    ],
  },
  {
    company: "StriveX",
    logo: "strivex",
    location: "Nantes, France",
    roles: [
      {
        title: "Founder",
        contract: "Self-employed",
        period: "11.2024 – 2026",
        years: "2024 – 2026",
        setup: "Remote",
        highlights: ["My own software business, closed in 2026."],
      },
    ],
  },
  {
    company: "Avancial",
    logo: "avancial",
    url: "https://www.avancial.com/",
    location: "Nantes, France",
    roles: [
      {
        title: "Full Stack Software Engineer",
        contract: "Fixed-term",
        period: "03.2023 – 06.2025",
        years: "2023 – 2025",
        setup: "On-site",
        highlights: [
          "Sole developer on the team, from architecture through production.",
          "Designed and shipped an internal Gantt tool on an Angular and Fastify stack, backed by a shared UI component set.",
          "Automated deployments to Azure virtual machines.",
        ],
      },
    ],
  },
];

// FAQ
export const faqItems = [
  {
    question: "What is your main tech stack?",
    answer:
      "I mostly work with Rust and Zig for native apps, CLI tools, and performance-sensitive systems, Next.js and TypeScript for the web, and Python for AI pipelines. On the AI side, I use Claude Code, multi-agent systems, advanced RAG, and MCP.",
  },
  {
    question: "What are you working on right now?",
    answer:
      "Paneflow is the main project: a modern multiplexer, built for you and your agents, on Mac, Windows, and Linux.",
  },
  {
    question: "How do you work?",
    answer:
      "I start from a real problem, ship a first version, and iterate from actual usage. The goal is not to make a showcase. It's to launch products that hold up.",
  },
  {
    question: "How do you use AI in your development workflow?",
    answer:
      "AI is central to my process. I use Claude Code with custom skills and subagents, multi-agent workflows for development, and Codex for code review and PRDs. I don't code line by line anymore. I orchestrate.",
  },
  {
    question: "Who do you build for?",
    answer:
      "For my own products. I'm open to serious conversations around open source, dev tools, and coding agents.",
  },
  {
    question: "What are you open to?",
    answer:
      "Mostly user feedback, conversations with other builders, open-source contributions, and product discussions that can sharpen what I am launching.",
  },
  {
    question: "Where do you work from?",
    answer:
      "I work remotely from France. It's the setup that lets me move with the least friction.",
  },
];
