// Add a new project by appending an object to `projects`.
// Each project automatically gets a card on the home page and its own page at /work/<slug>/.

export type ProjectCategory =
  | "Agentic AI"
  | "Desktop apps"
  | "Video automation"
  | "Infrastructure"
  | "Products"
  | "Web apps"
  | "Mobile apps";

export type ProjectStatus = "Built" | "Live pilot" | "In development" | "Experimental" | "Exploring";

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
  /** Featured projects run in the home-page reel; the rest appear in the "Built" grid. */
  featured?: boolean;
};

export const categories: ProjectCategory[] = [
  "Agentic AI",
  "Desktop apps",
  "Video automation",
  "Infrastructure",
  "Products",
  "Web apps",
  "Mobile apps",
];

export const projects: Project[] = [
  {
    slug: "tweak",
    featured: true,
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
    featured: true,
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
  {
    slug: "vidgrab",
    cover: { src: "/concepts/vidgrab.webp", width: 1280, height: 853, alt: "VidDown concept: paste a video link, download it, and see your downloads with quality and format" },
    name: "VidGrab / VidDown",
    kind: "Video downloader website",
    categories: ["Web apps", "Video automation"],
    status: "Built",
    summary: "A website where you paste a video link from YouTube, TikTok, Instagram, Facebook or X and download it in the quality you choose.",
    vision: "Downloading a video should take one paste and one click, with no software to install. VidGrab (also built under the name VidDown) keeps it that simple: paste the link, pick the quality and format, and the file is ready. A downloads list shows what finished, and a cookies file can be added for videos that need a signed-in session.",
    capabilities: [
      "Paste a link and download in one click",
      "Choose quality and format before downloading",
      "Works from the browser on phone and computer",
      "Downloads list with the status of each file",
      "Cookies file upload for private or age-restricted videos",
    ],
    stack: [],
    flow: {
      title: "How a download works",
      steps: [
        { label: "Paste", detail: "The visitor pastes a video link." },
        { label: "Read", detail: "The site reads the video and lists the qualities and formats it has." },
        { label: "Choose", detail: "The visitor picks a quality and format." },
        { label: "Download", detail: "The file is prepared and downloaded." },
      ],
    },
  },
  {
    slug: "yt-downloader",
    cover: { src: "/concepts/yt-downloader.webp", width: 1280, height: 853, alt: "YT Downloader concept in dark and light themes with a download queue and format and quality options" },
    name: "YT Downloader",
    kind: "Desktop YouTube downloader",
    categories: ["Desktop apps", "Video automation"],
    status: "Built",
    summary: "A desktop app that downloads YouTube videos through a queue, with the format and quality chosen for each one, in a dark or light theme.",
    vision: "A calm desktop tool for people who save a lot of videos: add links to a queue, set the format and quality once, and let the app work through the list while showing the progress of each download.",
    capabilities: ["Download queue with progress for each video", "Format and quality options", "History of finished downloads", "Dark and light themes"],
    stack: [],
    flow: {
      title: "How it works",
      steps: [
        { label: "Add", detail: "Paste one or more YouTube links." },
        { label: "Set", detail: "Choose the format and quality." },
        { label: "Queue", detail: "The app downloads the list one by one and shows progress." },
        { label: "Done", detail: "Finished files are saved and listed in the history." },
      ],
    },
  },
  {
    slug: "wa-sender",
    cover: { src: "/concepts/wa-sender.webp", width: 1280, height: 853, alt: "WA Sender SaaS concept showing all dashboard pages: messages, campaigns, contacts, templates, analytics and settings" },
    name: "WA Sender",
    kind: "WhatsApp messaging dashboard (SaaS)",
    categories: ["Web apps", "Products"],
    status: "Built",
    summary: "A web dashboard for sending WhatsApp messages: single messages, bulk campaigns from a CSV file, contacts, templates and a log of every message.",
    vision: "Small businesses talk to their customers on WhatsApp. WA Sender puts that in one dashboard: keep contacts, write reusable templates, send one message or a whole campaign, and check the log to see what was delivered and what failed.",
    capabilities: [
      "Send a single message to a phone number",
      "Bulk campaigns from an uploaded CSV file",
      "Contacts and message templates",
      "Message log with the status of every message",
      "Analytics, API keys and plan pages",
    ],
    stack: [],
    flow: {
      title: "How a campaign runs",
      steps: [
        { label: "Contacts", detail: "Upload a CSV or add contacts by hand." },
        { label: "Template", detail: "Write the message once, with fields for names." },
        { label: "Send", detail: "Start the campaign or send a single message." },
        { label: "Log", detail: "Each message shows as delivered, pending or failed." },
      ],
    },
  },
  {
    slug: "xpathpro",
    cover: { src: "/concepts/xpathpro.webp", width: 1254, height: 1254, alt: "XPathPro Element Capture Studio brand sheet with logo, colours, typography and buttons" },
    name: "XPathPro",
    kind: "Element capture studio for test automation",
    categories: ["Desktop apps"],
    status: "Built",
    summary: "Element Capture Studio: pick an element on a web page and get selectors you can paste into Selenium, Playwright or Cypress scripts.",
    vision: "Writing automation scripts starts with finding the right element. XPathPro turns that into a click: capture an element, see its XPath and CSS selectors, and copy the one you need into your test or scraper.",
    capabilities: ["Capture an element by clicking it", "XPath and CSS selectors for the captured element", "Copy-ready output for Selenium, Playwright and Cypress", "Own brand system: logo, colours and type"],
    stack: [],
    flow: {
      title: "How it works",
      steps: [
        { label: "Open", detail: "Open the page you want to automate." },
        { label: "Capture", detail: "Click the element you need." },
        { label: "Select", detail: "Compare the selectors it offers." },
        { label: "Copy", detail: "Paste the selector into your script." },
      ],
    },
  },
  {
    slug: "nxtai",
    cover: { src: "/concepts/nxtai.webp", width: 1280, height: 853, alt: "NxtAI brand sheet: logo variations, icon sizes, app icons, favicons and colour palette" },
    name: "NxtAI",
    kind: "AI trading-intelligence brand",
    categories: ["Products"],
    status: "Built",
    summary: "The brand and product direction for NxtAI, an AI-powered trading intelligence idea: logo system, app icons, favicons and colour palette.",
    vision: "NxtAI is an idea for using AI to help people read trading markets. The finished part is the identity: a full logo system in horizontal, stacked and icon forms, every app and browser icon size, and a dark palette built around the chart mark.",
    capabilities: ["Logo in horizontal, stacked, icon-only, monochrome and white versions", "Favicon and app icon sets in every common size", "Colour palette and exported file formats"],
    stack: [],
    flow: {
      title: "What was made",
      steps: [
        { label: "Mark", detail: "A chart-line logo mark with the N." },
        { label: "Lock-ups", detail: "Horizontal, stacked and icon-only versions." },
        { label: "Icons", detail: "Favicons and app icons from 16px up." },
        { label: "Palette", detail: "The brand colours and export files." },
      ],
    },
    note: "A brand and product idea. Nothing here is trading advice, and no trading results are claimed.",
  },
  {
    slug: "ali-ai",
    cover: { src: "/concepts/ali-ai.webp", width: 1280, height: 853, alt: "aLi AI Android app screens: splash, setup connection, main chat and error screen" },
    name: "aLi AI",
    kind: "Android AI chat app",
    categories: ["Mobile apps", "Agentic AI"],
    status: "Built",
    summary: "My own Android AI assistant app. It connects to a self-hosted AI server called Odysseus and gives me a clean chat on my phone.",
    vision: "I wanted my own assistant on my phone that talks to my own AI server instead of a paid cloud app. aLi AI is a Kotlin app: you enter the server address once, it connects, and you chat. If the server can't be reached it says so clearly and lets you retry or change the setup.",
    capabilities: [
      "Chat with a self-hosted AI server",
      "Setup screen for the server address, port and user",
      "Connection status with retry and manual setup",
      "Animated splash and loading states",
    ],
    stack: ["Kotlin", "Android", "MVVM", "Retrofit", "Coroutines", "Material 3", "Lottie"],
    flow: {
      title: "How the app connects",
      steps: [
        { label: "Setup", detail: "Enter the address of the Odysseus server." },
        { label: "Connect", detail: "The app checks the server and shows the result." },
        { label: "Chat", detail: "Messages go to the server and answers come back to the chat." },
        { label: "Recover", detail: "If the connection drops, retry or change the setup." },
      ],
    },
  },
  {
    slug: "ai-grammar-fixer",
    cover: { src: "/concepts/ai-grammar-fixer.webp", width: 1280, height: 853, alt: "AI Grammar Fixer for Windows: select text, press Ctrl+Space, and the fixed text replaces it" },
    name: "AI Grammar Fixer",
    kind: "Windows writing tool, runs locally",
    categories: ["Desktop apps", "Agentic AI"],
    status: "Built",
    summary: "Select text in any Windows app, press Ctrl+Space, and the corrected text replaces it. It uses a local AI model, so your writing stays on your computer.",
    vision: "Fixing a sentence shouldn't mean copying it into a website. AI Grammar Fixer sits in the background on Windows: select text anywhere, press the shortcut, and a local model returns the corrected version in place. Other actions, like making text more formal or translating it, work the same way.",
    capabilities: ["Works in any app through a keyboard shortcut", "Runs with a local model server", "Fix grammar, rewrite, change tone or translate", "Settings for the model and the shortcut"],
    stack: ["Windows", "Local LLM"],
    flow: {
      title: "How it works",
      steps: [
        { label: "Select", detail: "Select text in any app." },
        { label: "Shortcut", detail: "Press Ctrl+Space." },
        { label: "Fix", detail: "The local model corrects the text." },
        { label: "Replace", detail: "The fixed text replaces the selection." },
      ],
    },
  },
  {
    slug: "ai-lifeos",
    cover: { src: "/concepts/ai-lifeos.webp", width: 1280, height: 853, alt: "AI LifeOS ebook cover: Free AI System, a 7-day productivity accelerator by aLi" },
    name: "AI LifeOS",
    kind: "Free 7-day productivity ebook",
    categories: ["Products"],
    status: "Built",
    summary: "A free ebook by aLi: a 7-day plan for using AI to organise your work and daily life.",
    vision: "Most people try AI once and stop. AI LifeOS is a short, practical 7-day plan that sets up a simple personal system with AI, one day at a time, and it is free to read.",
    capabilities: ["A 7-day step-by-step plan", "Practical AI routines for work and daily life", "Free to read"],
    stack: [],
    flow: {
      title: "How the book is laid out",
      steps: [
        { label: "Start", detail: "Why a personal AI system helps." },
        { label: "Seven days", detail: "One small setup step each day." },
        { label: "Keep going", detail: "Turning the routine into a habit." },
      ],
    },
  },
  {
    slug: "opencode-pa",
    cover: { src: "/concepts/opencode-pa.webp", width: 1280, height: 853, alt: "OpenCode PA dashboard concept with tasks, agents, memory, task flow and a live event stream" },
    name: "OpenCode PA",
    kind: "Personal assistant agent on OpenCode",
    categories: ["Agentic AI"],
    status: "Built",
    summary: "A personal assistant built on OpenCode, with a dashboard for its tasks, agents, memory and a live stream of what it is doing.",
    vision: "A personal assistant should show its work. OpenCode PA runs agents on top of OpenCode and puts everything in one dashboard: the current tasks, which agent is on each, what it remembers, the steps of each task and a live event stream.",
    capabilities: ["Task list with status", "Agents that take tasks", "Memory and knowledge view", "Task execution flow", "Live event stream"],
    stack: ["OpenCode"],
    flow: {
      title: "How a task moves",
      steps: [
        { label: "Ask", detail: "A task is given to the assistant." },
        { label: "Assign", detail: "An agent takes the task." },
        { label: "Work", detail: "Each step appears in the live event stream." },
        { label: "Remember", detail: "Useful results are saved to memory." },
      ],
    },
  },
  {
    slug: "coinstiks",
    name: "Coinstiks",
    kind: "Character system for a finance channel",
    categories: ["Video automation"],
    status: "Built",
    summary: "The 2.5D character system for Coinstiks, a finance video channel: characters with expressions, mouth shapes for lip-sync, and poses ready for animation.",
    vision: "A finance channel needs a cast that can explain things on screen. Coinstiks is that system: each character is built in layers with a set of expressions, mouth shapes for syncing to the voice and poses, so videos can be animated from the script.",
    capabilities: ["Layered 2.5D characters", "Expression sets", "Mouth shapes for lip-sync", "Poses for scenes"],
    stack: [],
    flow: {
      title: "How a character is used",
      steps: [
        { label: "Script", detail: "The episode is written and voiced." },
        { label: "Pose", detail: "Each scene picks a pose and an expression." },
        { label: "Lip-sync", detail: "Mouth shapes follow the voice." },
        { label: "Render", detail: "The animated scene goes into the video." },
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const builtProjects = projects.filter((p) => !p.featured);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
