// Technologies Ali works with. These are tools in use, not claims of expertise or proficiency levels.
// `usedIn` links a skill to project slugs, so the site can show where each one shows up.

export type Skill = { name: string; usedIn?: string[] };
export type SkillGroup = { id: string; title: string; blurb: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "web",
    title: "Programming & web",
    blurb: "The languages and frameworks the products are written in.",
    skills: [
      { name: "Python", usedIn: ["agenticos", "local-ai-infrastructure", "ownpay"] },
      { name: "JavaScript", usedIn: ["tweak", "ownpay"] },
      { name: "TypeScript", usedIn: ["alis-agent", "flyt-studio", "crazyscaleshorts"] },
      { name: "HTML5", usedIn: ["ownpay"] },
      { name: "CSS3", usedIn: ["ownpay"] },
      { name: "Node.js", usedIn: ["alis-agent", "tweak", "crazyscaleshorts"] },
      { name: "React", usedIn: ["alis-agent", "flyt-studio", "crazyscaleshorts"] },
      { name: "Next.js" },
      { name: "FastAPI", usedIn: ["agenticos", "local-ai-infrastructure", "ownpay"] },
    ],
  },
  {
    id: "ai",
    title: "AI & agentic systems",
    blurb: "Connecting models and agents so they can plan and act together.",
    skills: [
      { name: "OpenCode", usedIn: ["agenticos", "alis-agent", "tweak"] },
      { name: "Codex" },
      { name: "Ollama", usedIn: ["agenticos", "alis-agent", "local-ai-infrastructure"] },
      { name: "Local LLM deployment", usedIn: ["local-ai-infrastructure"] },
      { name: "Multi-agent architecture", usedIn: ["agenticos", "alis-agent", "tweak"] },
      { name: "Agent orchestration", usedIn: ["agenticos", "tweak"] },
      { name: "Shared AI memory", usedIn: ["agenticos", "alis-agent"] },
      { name: "AI-powered automation", usedIn: ["tweak", "flyt-studio"] },
      { name: "Model integration & routing", usedIn: ["agenticos"] },
      { name: "Prompt engineering" },
      { name: "AI workflow design", usedIn: ["flyt-studio", "crazyscaleshorts"] },
    ],
  },
  {
    id: "desktop",
    title: "Desktop & applications",
    blurb: "Apps that run on the user's own machine and talk to services.",
    skills: [
      { name: "Electron", usedIn: ["alis-agent", "tweak", "flyt-studio"] },
      { name: "Node.js desktop apps", usedIn: ["alis-agent", "tweak"] },
      { name: "Cross-platform architecture", usedIn: ["alis-agent", "flyt-studio"] },
      { name: "API integrations", usedIn: ["flyt-studio", "tweak"] },
      { name: "REST APIs", usedIn: ["ownpay", "alis-agent"] },
      { name: "Server-Sent Events (SSE)", usedIn: ["agenticos"] },
    ],
  },
  {
    id: "video",
    title: "Video & creative automation",
    blurb: "Turning scripts and data into rendered video, automatically.",
    skills: [
      { name: "FFmpeg", usedIn: ["tweak", "flyt-studio", "crazyscaleshorts"] },
      { name: "Remotion", usedIn: ["tweak", "flyt-studio", "crazyscaleshorts"] },
      { name: "HyperFrames", usedIn: ["tweak"] },
      { name: "Automated video production", usedIn: ["tweak", "flyt-studio", "crazyscaleshorts"] },
      { name: "AI content pipelines", usedIn: ["tweak", "flyt-studio"] },
      { name: "TTS integration", usedIn: ["tweak", "crazyscaleshorts"] },
      { name: "YouTube automation", usedIn: ["tweak", "flyt-studio"] },
      { name: "Motion graphics engineering", usedIn: ["crazyscaleshorts"] },
    ],
  },
  {
    id: "infra",
    title: "Infrastructure & tools",
    blurb: "Where the systems run and how they are shipped.",
    skills: [
      { name: "Linux", usedIn: ["local-ai-infrastructure"] },
      { name: "Ubuntu VPS", usedIn: ["local-ai-infrastructure"] },
      { name: "Docker", usedIn: ["local-ai-infrastructure"] },
      { name: "PostgreSQL", usedIn: ["agenticos", "local-ai-infrastructure"] },
      { name: "Redis", usedIn: ["agenticos", "local-ai-infrastructure"] },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Firebase" },
      { name: "Ollama server deployment", usedIn: ["local-ai-infrastructure"] },
    ],
  },
];
