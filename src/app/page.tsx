import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { site } from "@/data/site";
import { services, faqs } from "@/data/services";
import { Hero } from "@/components/Hero";
import { HeroMesh } from "@/components/HeroMesh";
import { SkillMap } from "@/components/SkillMap";
import { ProjectGrid } from "@/components/ProjectGrid";
import { AgentStack } from "@/components/AgentStack";
import { ContactOptions } from "@/components/ContactOptions";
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
      <h2 id={id} className="t-h2 wipe text-text">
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

      {/* ---------------- About ---------------- */}
      <section aria-labelledby="about" className="py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead id="about" title="About me" />
            <div className="mt-10 flex items-center gap-5">
              <div className="overflow-hidden rounded-2xl border border-line-2" data-parallax="0.04">
                <Image
                  src={site.photo}
                  alt="Ahammad Ali (aLi), independent developer and AI automation engineer from Bangladesh"
                  width={128}
                  height={128}
                  className="h-32 w-32 object-cover"
                />
              </div>
              <dl className="grid gap-2 text-[0.92rem]">
                <div className="flex gap-2">
                  <dt className="text-text-3">Name</dt>
                  <dd className="text-text">Ahammad Ali</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-text-3">Known as</dt>
                  <dd className="text-text">aLi, Ali Bhai</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-text-3">Based in</dt>
                  <dd className="text-text">{site.location}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-text-3">Works as</dt>
                  <dd className="text-text">Independent technology builder</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="space-y-5 text-[1.08rem] leading-8 text-text-2">
            <p className="text-text">
              I&apos;m Ahammad Ali, an independent developer and technology enthusiast from Bangladesh. Most people call
              me aLi, or Ali Bhai. I build software, intelligent AI agents, automation systems, and creative digital
              products.
            </p>
            <p>
              My work sits at the intersection of software engineering, artificial intelligence, automation, and creative
              technology. I&apos;m particularly interested in building systems where multiple AI agents can collaborate,
              understand context, execute complex tasks, and work together as an intelligent digital team.
            </p>
            <p>
              I don&apos;t just experiment with AI tools. I explore how to connect them, extend them, and turn them into
              practical products.
            </p>
            <blockquote className="mt-10 border-l-2 border-accent pl-6">
              <p className="font-display text-[clamp(1.6rem,3.2vw,2.3rem)] leading-tight tracking-tight text-text">
                Think beyond the limitations. Build the system. Make it work.
              </p>
              <footer className="mt-3 text-[0.88rem] text-text-3">My approach, in three sentences</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ---------------- Expertise ---------------- */}
      <section aria-labelledby="expertise" className="border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="expertise" title="Technical expertise">
            The tools and technologies I build with, grouped by what they are for. Instead of self-rated percentages,
            the small squares beside a tool count the projects on this site that use it. Hover or tap one to see which.
          </SectionHead>
          <div className="mt-12">
            <SkillMap />
          </div>
        </div>
      </section>

      {/* ---------------- Work ---------------- */}
      <section aria-labelledby="work" className="border-t border-line py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="work" title="Featured projects">
            Real projects and initiatives, most of them still being built. Each one has its own page with the idea, what
            it does and how the parts fit together.
          </SectionHead>
          <div className="mt-10">
            <ProjectGrid />
          </div>
        </div>
      </section>

      {/* ---------------- Agentic systems ---------------- */}
      <section aria-labelledby="agents" className="border-t border-line bg-bg-2 py-24 sm:py-32">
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
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title} className="bg-bg p-6 sm:p-7">
                <span className="font-mono text-[0.78rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 mt-4 text-xl text-text">{p.title}</h3>
                <p className="mt-2 leading-7 text-text-2">{p.text}</p>
              </li>
            ))}
          </ol>
          <figure className="mx-auto mt-24 max-w-5xl">
            <blockquote>
              <p className="t-display text-[clamp(2rem,5vw,4.2rem)] leading-[1.04] text-text">
                <ScrollWords text="“I believe the next generation of software won’t just respond to commands. It will understand goals, coordinate intelligence, and execute meaningful work.”" />
              </p>
            </blockquote>
            <figcaption className="mt-6 text-text-3">Ahammad Ali</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <section aria-labelledby="services" className="border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x">
          <SectionHead id="services" title="What I can build for you">
            If you need an AI agent, an automation or a product built, these are the kinds of work I take on.
          </SectionHead>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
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
          <ul className="mt-12 divide-y divide-line border-y border-line">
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
      <section aria-labelledby="faq" className="border-t border-line bg-bg-2 py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHead id="faq" title="Questions people ask" />
          <div className="divide-y divide-line border-y border-line">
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
      <section aria-labelledby="contact" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
        <div
          className="pointer-events-none absolute -bottom-48 left-[-10%] h-[30rem] w-[30rem] rounded-full blur-[120px]"
          style={{ background: "var(--glow)" }}
          aria-hidden="true"
        />
        <div className="container-x relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHead id="contact" title="Let's build something that works">
              Have an idea for an agent, an automation or a product? Tell me what you want to build. WhatsApp is the
              fastest way to reach me.
            </SectionHead>
            <Link
              href="/work/ownpay/"
              className="mt-10 inline-flex items-center gap-2 text-[0.95rem] text-text-2 underline decoration-line-2 underline-offset-4 hover:text-text"
            >
              See OWNPAY, a product I&apos;m taking to real shops
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <ContactOptions />
        </div>
      </section>
    </>
  );
}
