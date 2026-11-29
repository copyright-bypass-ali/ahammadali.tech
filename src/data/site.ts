// Single source of truth for personal details. Edit here, the whole site updates.

export const site = {
  url: "https://ahammadali.tech",
  name: "Ahammad Ali",
  brand: "aLi",
  title: "Ahammad Ali (aLi) — AI Agent Developer & Automation Engineer, Bangladesh",
  shortTitle: "Ahammad Ali — aLi",
  description:
    "Ahammad Ali, known as aLi or Ali Bhai, is an independent AI agent developer and automation engineer from Bangladesh. He builds multi-agent AI systems, YouTube and video automation, desktop apps and full-stack products.",
  nicknames: ["aLi", "Ali", "aLi Bhai", "Ali Bhai", "Ahammad Ali Bhai"],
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
  email: "c.ahammadali@gmail.com",
  facebook: "https://www.facebook.com/c.ahammadalii",
  facebookHandle: "c.ahammadalii",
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
