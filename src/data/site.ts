// Single source of truth for personal details. Edit here, the whole site updates.

export const site = {
  url: "https://ahammadali.tech",
  name: "Ahammad Ali",
  brand: "aLi",
  title: "Ahammad Ali (aLi) — Independent Developer & AI Automation Engineer",
  shortTitle: "Ahammad Ali — aLi",
  description:
    "Ahammad Ali (aLi) is an independent developer from Bangladesh building AI agents, multi-agent systems, automation pipelines, desktop apps and full-stack products.",
  roles: [
    "Independent Developer",
    "AI Automation Engineer",
    "Full-Stack Developer",
    "Agentic AI Builder",
  ],
  location: "Bangladesh",
  tagline: "From ambitious ideas to intelligent systems.",
  motto: "Think beyond the limitations. Build the system. Make it work.",
  photo: "/ahammad-ali.webp",
  github: "https://github.com/copyright-bypass-ali",
  githubHandle: "copyright-bypass-ali",
  whatsapp: [
    { label: "+880 1740-628910", number: "8801740628910" },
    { label: "+880 1309-414191", number: "8801309414191" },
  ],
} as const;

export const nav = [
  { href: "/#about", label: "About" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#work", label: "Work" },
  { href: "/#agents", label: "Agentic systems" },
  { href: "/#philosophy", label: "Philosophy" },
  { href: "/#contact", label: "Contact" },
] as const;
