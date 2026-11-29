// Add a new project by appending an object to `projects`.
// Each project automatically gets a card on the home page and its own page at /work/<slug>/.

export type ProjectCategory =
  | "Agentic AI"
  | "Desktop apps"
  | "Video automation"
  | "Infrastructure"
  | "Products";

export type ProjectStatus = "Live pilot" | "In development" | "Experimental" | "Exploring";

export type FlowStep = { label: string; detail: string };

export type Project = {
  slug: string;
  name: string;
  kind: string; // the category line written by Ali
  categories: ProjectCategory[];
  status: ProjectStatus;
  summary: string;
  vision: string;
  capabilities: string[];
  stack: string[];
  /** Ordered flow shown as the architecture diagram on the case-study page. */
  flow: { title: string; steps: FlowStep[] };
  link?: { href: string; label: string };
  /** A concept design image (mock-up, not a screenshot of a shipped product). */
  cover?: { src: string; width: number; height: number; alt: string };
  note?: string;
};

export const categories: ProjectCategory[] = [
  "Agentic AI",
  "Desktop apps",
  "Video automation",
  "Infrastructure",
  "Products",
];

export const projects: Project[] = [
  {
    slug: "tweak",
    cover: { src: "/concepts/tweak.webp", width: 1254, height: 1254, alt: "Tweak brand concept: the T logo, app icons and desktop, mobile and browser mock-ups" },
    name: "Tweak",
    kind: "Faceless YouTube automation, my largest project",
    categories: ["Video automation", "Agentic AI", "Desktop apps"],
    status: "In development",
    summary:
      "My largest project: a desktop control platform where a team of AI agents researches, writes, voices, edits and packages faceless YouTube videos, ready for a person to publish.",
    vision:
      "Every stage of making a faceless YouTube video is its own expert AI agent: research, script, voice, footage, editing, thumbnail, SEO and a policy check. One engine runs many orchestrators, and each channel is an option with its own brand rules, hooks and voice. The first channel is a news channel. Tweak stops at a ready-to-publish folder on purpose: the owner reviews every video and uploads it by hand, and nothing is posted to YouTube automatically. Ratings on finished videos turn into lessons, so the agents improve over time.",
    capabilities: [
      "One engine, many orchestrators: each channel has its own agent behaviour",
      "Research agent: viral concepts from the channel profile, each with a viability score",
      "Script agent: full narration plus a scene-by-scene visual plan",
      "Voice agent: local Kokoro text-to-speech narration",
      "Footage agent: free-licensed assets only (Pexels, Pixabay, Unsplash, Archive.org)",
      "Editor agent: Remotion and FFmpeg for cuts, captions and voice sync",
      "Thumbnail, SEO and policy agents, with the policy check as a gate before ready",
      "Self-improvement loop: ratings become lessons that improve the agents",
    ],
    stack: ["Electron", "TypeScript", "OpenCode", "Kokoro TTS", "Remotion", "FFmpeg", "Hyperframes", "Free stock APIs"],
    flow: {
      title: "The production loop for one video",
      steps: [
        { label: "Research", detail: "Three viral concepts with keywords and a viability score." },
        { label: "Script", detail: "Full narration and a scene-by-scene visual plan." },
        { label: "Footage", detail: "Free-licensed clips and images that match each scene, with attribution." },
        { label: "Voice", detail: "Kokoro text-to-speech narration with pacing data." },
        { label: "Edit", detail: "Remotion and FFmpeg assemble the video with captions and voice sync." },
        { label: "Thumbnail", detail: "A concept and a generated 16:9 image." },
        { label: "SEO", detail: "Title options, tags and a description." },
        { label: "Policy", detail: "A compliance check of the script and footage before anything is marked ready." },
        { label: "Ready", detail: "One folder with the video, voice, script, thumbnail and metadata. The owner reviews it and uploads by hand." },
      ],
    },
    note: "In development. The engine, the orchestrator and the channel registry are built; the specialist agents are being built one slice at a time. Uploading to YouTube stays manual by design.",
  },
  {
    slug: "agenticos",
    name: "AgenticOS",
    kind: "Multi-agent AI operating system",
    categories: ["Agentic AI", "Infrastructure"],
    status: "In development",
    summary:
      "A personal AI operating system where several models and autonomous agents work together through one shared intelligence layer.",
    vision:
      "The goal is a digital team that can think, plan, delegate, execute and collaborate. Instead of one chatbot answering one prompt, a planner breaks a goal into tasks, specialist agents pick them up, and every agent reads from and writes to the same memory so the team keeps its context.",
    capabilities: [
      "Multi-agent orchestration",
      "Shared memory between agents",
      "AI assistant and planner",
      "Task lifecycle management",
      "OpenCode integration",
      "Ollama local AI integration",
      "Telegram AI assistant",
      "Real-time agent communication",
      "AI-powered task execution",
    ],
    stack: ["Python", "FastAPI", "Ollama", "OpenCode", "Telegram Bot API", "SSE", "PostgreSQL", "Redis"],
    flow: {
      title: "How a goal moves through AgenticOS",
      steps: [
        { label: "Goal", detail: "A request arrives from the desktop, the API or Telegram." },
        { label: "Planner", detail: "Breaks the goal into tasks and picks the right agent and model for each one." },
        { label: "Agents", detail: "Coding, research and execution agents work on their tasks in parallel." },
        { label: "Shared memory", detail: "Every agent reads context from and writes results to one memory layer." },
        { label: "Result", detail: "Task states stream back in real time until the goal is complete." },
      ],
    },
  },
  {
    slug: "alis-agent",
    name: "aLi's Agent",
    kind: "AI desktop teammate",
    categories: ["Agentic AI", "Desktop apps"],
    status: "In development",
    summary:
      "An Electron desktop app designed to work like a personal teammate: specialist agents that code, research and run tasks on your computer, with your permission.",
    vision:
      "A teammate lives where the work happens. aLi's Agent sits on the desktop, takes tasks into a queue, hands them to the right specialist, and only touches files, the terminal or other apps after the user allows it.",
    capabilities: [
      "Desktop AI assistant",
      "OpenCode integration",
      "Specialist coding and research agents",
      "Task queue and scheduling",
      "Shared memory",
      "Permission-controlled computer operations",
      "Agent collaboration",
      "Filesystem and CLI integration",
      "Automated workflows",
    ],
    stack: ["Electron", "Node.js", "TypeScript", "React", "OpenCode", "Ollama", "REST APIs"],
    flow: {
      title: "How a task is handled",
      steps: [
        { label: "Ask", detail: "The user gives a task in the desktop app or schedules it for later." },
        { label: "Queue", detail: "The task waits in a queue with its priority and schedule." },
        { label: "Specialist", detail: "A coding or research agent takes it, with shared memory for context." },
        { label: "Permission", detail: "Any file, CLI or system action is shown to the user before it runs." },
        { label: "Done", detail: "The result and what changed are reported back in the app." },
      ],
    },
  },
  {
    slug: "flyt-studio",
    cover: { src: "/concepts/flyt-studio.webp", width: 1280, height: 853, alt: "FLYT Studio dashboard concept with research, content pipeline and quick actions panels" },
    name: "FLYT Studio",
    kind: "AI-powered video production",
    categories: ["Video automation", "Desktop apps"],
    status: "In development",
    summary:
      "A desktop app that brings the whole faceless YouTube workflow into one place, from research to publishing and growth.",
    vision:
      "A faceless channel usually means a dozen tools and a lot of copy-paste. FLYT Studio treats the channel as one pipeline, so each stage hands its output straight to the next.",
    capabilities: [
      "Topic research",
      "Video planning",
      "Script creation",
      "Video generation",
      "Editing",
      "Publishing",
      "Analytics",
      "Channel growth",
    ],
    stack: ["Electron", "React", "TypeScript", "Remotion", "FFmpeg", "AI integrations"],
    flow: {
      title: "Production pipeline",
      steps: [
        { label: "Research", detail: "Find topics worth making." },
        { label: "Plan & script", detail: "Turn a topic into a plan and a script." },
        { label: "Generate", detail: "Build scenes and voice with Remotion and AI tools." },
        { label: "Edit", detail: "Assemble and finish with FFmpeg." },
        { label: "Publish & learn", detail: "Upload, then read analytics to plan the next video." },
      ],
    },
  },
  {
    slug: "crazyscaleshorts",
    cover: { src: "/concepts/crazyscaleshorts.webp", width: 1280, height: 853, alt: "Stickman Engine character sheet: aLi and the channel cast with expressions and action poses" },
    name: "CrazyScaleShorts",
    kind: "Automated video engineering",
    categories: ["Video automation"],
    status: "Experimental",
    summary:
      "An experimental engine that writes, narrates and animates short-form stickman videos automatically.",
    vision:
      "Short-form video as code: a story goes in, and a rendered short comes out with narration and animation kept in sync, so one idea can become many videos.",
    capabilities: [
      "Automated storytelling",
      "AI-assisted scripts",
      "Stickman animation",
      "Remotion rendering",
      "FFmpeg processing",
      "Text-to-speech integration",
      "Narration-synchronised animation",
      "Automated video generation",
    ],
    stack: ["Remotion", "React", "TypeScript", "FFmpeg", "TTS", "Node.js"],
    flow: {
      title: "From idea to short",
      steps: [
        { label: "Story", detail: "An AI-assisted script is written for the idea." },
        { label: "Voice", detail: "Text-to-speech records the narration." },
        { label: "Timing", detail: "Word timings drive when each animation happens." },
        { label: "Render", detail: "Remotion renders the stickman scenes; FFmpeg finishes the file." },
      ],
    },
  },
  {
    slug: "local-ai-infrastructure",
    name: "Local AI Infrastructure",
    kind: "Self-hosted artificial intelligence",
    categories: ["Infrastructure", "Agentic AI"],
    status: "Exploring",
    summary:
      "Running AI on infrastructure I control: local models, a Linux VPS and self-hosted services.",
    vision:
      "More control over infrastructure, models, privacy and execution. Local and self-hosted models are the base layer the agent projects can run on, without depending on one provider.",
    capabilities: [
      "Local model serving with Ollama",
      "Hugging Face models",
      "Linux VPS setup",
      "API layer with FastAPI",
      "Data with PostgreSQL and Redis",
      "Containers with Docker",
    ],
    stack: ["Ollama", "Hugging Face", "Ubuntu VPS", "Python", "FastAPI", "PostgreSQL", "Redis", "Docker"],
    flow: {
      title: "The stack, bottom to top",
      steps: [
        { label: "Server", detail: "Ubuntu VPS or local machine, services in Docker." },
        { label: "Models", detail: "Ollama serves local and Hugging Face models." },
        { label: "Data", detail: "PostgreSQL for records, Redis for queues and fast state." },
        { label: "API", detail: "FastAPI exposes the models and data to apps and agents." },
      ],
    },
  },
  {
    slug: "ownpay",
    cover: { src: "/concepts/ownpay.webp", width: 1280, height: 853, alt: "OWNPAY lock screen concepts in ten visual styles, in Bangla, for a locked financed phone" },
    name: "OWNPAY",
    kind: "EMI phone-lock system for phone shops",
    categories: ["Products"],
    status: "Live pilot",
    summary:
      "Helps phone shops in Bangladesh sell phones on monthly instalments: track customers and payments, and lock a financed phone when payments are missed.",
    vision:
      "Built first for a family phone shop and planned as a service for nearby shopkeepers. The shop owner manages customers and instalments from a dashboard; an Android agent app on the financed phone checks in and locks or unlocks it based on payment status, with the customer's consent and emergency calls always allowed.",
    capabilities: [
      "Customer and instalment management",
      "EMI schedule calculation",
      "Payment reminders",
      "Remote lock and unlock of financed phones",
      "Android device-owner agent app",
      "Bangla and English web dashboard",
    ],
    stack: ["Python", "FastAPI", "Kotlin", "Android", "HTML", "CSS", "JavaScript", "Cloudflare Workers"],
    flow: {
      title: "How OWNPAY works",
      steps: [
        { label: "Sale", detail: "The shop adds the customer, the phone and the instalment plan." },
        { label: "Enrol", detail: "The agent app is set up on the phone with the customer's consent." },
        { label: "Check-in", detail: "The phone checks in with the server on a schedule." },
        { label: "Lock / unlock", detail: "Missed payment locks the phone; payment unlocks it." },
      ],
    },
    link: { href: "https://ownpay.ahammadali.tech", label: "Visit ownpay.ahammadali.tech" },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
