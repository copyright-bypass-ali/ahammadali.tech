import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { services, faqs } from "@/data/services";
import { Hero } from "@/components/Hero";
import { HeroMesh } from "@/components/HeroMesh";
import { SkillMap } from "@/components/SkillMap";
import { ProjectReel } from "@/components/ProjectReel";
import { Manifesto } from "@/components/Manifesto";
import { AboutMe } from "@/components/AboutMe";
import { TweakPipeline } from "@/components/TweakPipeline";
import { AgentStack } from "@/components/AgentStack";
import { ContactStudio } from "@/components/ContactStudio";
import { BuiltGrid } from "@/components/BuiltGrid";
import { ScrollWords } from "@/components/ScrollWords";
import { JsonLd } from "@/components/JsonLd";

const principles = [
  { title: "Systems thinking", text: "Understand the complete architecture before building individual components." },
  { title: "AI-first engineering", text: "Use AI as a collaborator, not merely a chatbot." },
  { title: "Automation", text: "Eliminate repetitive work through intelligent workflows." },
  { title: "Independence", text: "Explore self-hosted infrastructure and open-source technologies." },
  { title: "Continuous learning", text: "Experiment, build, test, break, and improve." },
  { title: "Execution", text: "Turn ambitious ideas into functional software." },
];

const experiments = [
  {
    title: "Memory that a whole team of agents can share",
    text: "Letting several agents read and write one context without stepping on each other or losing the thread.",
    projects: [
      { slug: "agenticos", name: "AgenticOS" },
      { slug: "alis-agent", name: "aLi's Agent" },
    ],
  },
  {
    title: "Routing each task to the right model",
    text: "Choosing between local Ollama models and cloud models per task, by cost, privacy and difficulty.",
    projects: [
      { slug: "agenticos", name: "AgenticOS" },
      { slug: "local-ai-infrastructure", name: "Local AI Infrastructure" },
    ],
  },
  {
    title: "Animation timed to the narration",
    text: "Using text-to-speech word timings to drive when every stickman movement happens.",
    projects: [{ slug: "crazyscaleshorts", name: "CrazyScaleShorts" }],
  },
  {
    title: "Desktop agents that ask before they act",
    text: "A permission step between an agent's plan and any change to files, the terminal or other apps.",
    projects: [{ slug: "alis-agent", name: "aLi's Agent" }],
  },
  {
    title: "Taking OWNPAY into a real phone shop",
    text: "Preparing the pilot of the EMI phone-lock system with a family phone shop in Bangladesh.",
    projects: [{ slug: "ownpay", name: "OWNPAY" }],
  },
];

const credits = ["AI agents", "Automation", "Multi-agent systems", "Desktop apps", "Video engines", "Full-stack", "Local AI"];

function SectionHead({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="t-h2 text-text" data-split>
        {title}
        <span className="node" aria-hidden="true" />
      </h2>
      {children && <div className="t-lead mt-5 max-w-2xl">{children}</div>}
    </div>
  );
}

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />
      <Hero />

      {/* ---------------- Credits band ---------------- */}
      <div className="credits" aria-hidden="true">
        <div className="credits-track" data-marquee>
          {[...credits, ...credits].map((c, i) => (
            <span key={i} className="flex items-center gap-[2.2rem]">
              <span className={i % 2 ? "outline" : "text-text"}>{c}</span>
              <span className="sq" />
            </span>
          ))}
        </div>
      </div>

      <AboutMe />

      <Manifesto />

      {/* ---------------- Expertise ---------------- */}
      <section aria-labelledby="expertise" data-curtain className="border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="expertise" title="Technical expertise">
            The tools and technologies I build with, grouped by what they are for. Instead of self-rated percentages,
            the small squares beside a tool count the projects on this site that use it. Hover or tap one to see which.
          </SectionHead>
          <div className="mt-12">
            <div data-rise-deep><SkillMap /></div>
          </div>
        </div>
      </section>

      {/* ---------------- Work ---------------- */}
      <section aria-labelledby="work" className="border-t border-line pt-24 pb-16 sm:pt-32">
        <div className="container-x work-intro">
          <SectionHead id="work" title="Featured projects">
            Real projects and initiatives, most of them still being built. Each one has its own page with the idea, what
            it does and how the parts fit together. Keep scrolling to run through the reel.
          </SectionHead>
        </div>
        <div className="mt-10">
          <ProjectReel />
        </div>
      </section>

      {/* ---------------- Built and finished ---------------- */}
      <section aria-labelledby="built" data-curtain className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="built" title="Built and finished">
            Ten more projects I have finished: downloaders, a WhatsApp sender, an Android AI app, desktop tools, a brand
            and a free ebook. Pictures are concept designs; open any card for the details.
          </SectionHead>
          <div className="mt-12">
            <BuiltGrid />
          </div>
        </div>
      </section>

      {/* ---------------- Tweak spotlight ---------------- */}
      <section aria-labelledby="tweak-spot" data-curtain className="tweak-spot relative overflow-hidden border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-[0.78rem] uppercase tracking-[0.08em] text-accent">Largest project · in development</p>
              <SectionHead id="tweak-spot" title="Inside Tweak">
                A faceless YouTube studio run by a team of AI agents. One orchestrator calls eight specialists in turn, every
                result lands in a ready-to-publish folder, and the owner reviews and uploads each video by hand.
              </SectionHead>
            </div>
            <Link href="/work/tweak/" className="btn btn-ghost self-start lg:self-end" data-cursor="Open">
              Read the Tweak case study
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="mt-14" data-pipeline>
            <TweakPipeline id="home-tp" />
          </div>
        </div>
      </section>

      {/* ---------------- Agentic systems ---------------- */}
      <section aria-labelledby="agents" data-curtain className="border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <SectionHead id="agents" title="AI & agentic systems" />
              <p className="t-lead mt-6">
                A single chatbot answers one prompt. The systems I build are teams: a planner, a router that picks the
                right model, specialist agents, and a permission step before anything touches a real computer, all
                connected through one shared memory.
              </p>
            </div>
            <HeroMesh />
          </div>
          <div className="mt-14">
            <AgentStack />
          </div>
        </div>
      </section>

      {/* ---------------- Philosophy ---------------- */}
      <section aria-labelledby="philosophy" className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="philosophy" title="I Build Systems, Not Just Software" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" data-rise-inner>
            {principles.map((p, i) => (
              <li key={p.title} className="bg-bg p-6 sm:p-7">
                <span className="font-mono text-[0.78rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 mt-4 text-xl text-text">{p.title}</h3>
                <p className="mt-2 leading-7 text-text-2">{p.text}</p>
              </li>
            ))}
          </ol>
          <figure className="mx-auto mt-24 max-w-5xl" data-float="12">
            <blockquote>
              <p className="t-display text-[clamp(2rem,5vw,4.2rem)] leading-[1.04] text-text">
                <ScrollWords text="“I believe the next generation of software won’t just respond to commands. It will understand goals, coordinate intelligence, and execute meaningful work.”" />
              </p>
            </blockquote>
            <figcaption className="mt-6 text-text-3">AHAMMAD ALI</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section aria-labelledby="services" data-curtain className="border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="services" title="What I can build for you">
            If you need an AI agent, an automation or a product built, these are the kinds of work I take on.
          </SectionHead>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3" data-rise-inner>
            {services.map((s) => (
              <li key={s.title} className="group bg-bg-2 p-6 transition-colors hover:bg-panel sm:p-7">
                <span className="block h-2 w-2 rounded-[2px] bg-accent transition-transform duration-500 group-hover:scale-150" aria-hidden="true" />
                <h3 className="t-h3 mt-5 text-xl text-text">{s.title}</h3>
                <p className="mt-2 leading-7 text-text-2">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Current experiments ---------------- */}
      <section aria-labelledby="experiments" className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="experiments" title="Current experiments">
            The open questions I&apos;m working through right now, and where each one is being tested.
          </SectionHead>
          <ul className="mt-12 divide-y divide-line border-y border-line" data-rise>
            {experiments.map((e) => (
              <li key={e.title} className="grid gap-3 py-7 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)_minmax(0,13rem)] md:items-baseline md:gap-10">
                <h3 className="t-h3 text-[1.2rem] text-text">{e.title}</h3>
                <p className="leading-7 text-text-2">{e.text}</p>
                <p className="flex flex-wrap gap-2 md:justify-end">
                  {e.projects.map((p) => (
                    <Link key={p.slug} href={`/work/${p.slug}/`} className="tag hover:border-line-2 hover:text-text">
                      {p.name}
                    </Link>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section aria-labelledby="faq" data-curtain className="border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead id="faq" title="Questions people ask" />
          <div className="divide-y divide-line border-y border-line" data-rise>
            {faqs.map((f) => (
              <details key={f.q} className="faq group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left">
                  <h3 className="t-h3 text-[1.15rem] text-text">{f.q}</h3>
                  <Plus size={18} className="shrink-0 text-text-3 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 leading-7 text-text-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section aria-labelledby="contact" className="contact-section border-t border-line py-24 sm:py-32">
        <div
          className="pointer-events-none absolute -bottom-48 left-[-10%] h-[30rem] w-[30rem] rounded-full blur-[120px]"
          style={{ background: "var(--glow)" }}
          aria-hidden="true"
        />
        <div className="container-x relative">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHead id="contact" title="Let's build something that works">
              Pick what you want to build, add a line if you like, and send it straight to my WhatsApp or inbox. Every
              way to reach me is on the card.
            </SectionHead>
            <Link
              href="/work/ownpay/"
              className="inline-flex items-center gap-2 text-[0.95rem] text-text-2 underline decoration-line-2 underline-offset-4 hover:text-text"
            >
              See OWNPAY, a product I&apos;m taking to real shops
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <ContactStudio />
        </div>
      </section>
    </>
  );
}
