import Image from "next/image";
import { site } from "@/data/site";

const BUILDS = ["AI agents", "automation", "video engines", "desktop apps", "real products"];

const FACTS = [
  { k: "Name", v: "Ahammad Ali" },
  { k: "Known as", v: "aLi · Ali Bhai" },
  { k: "Based in", v: site.location },
  { k: "Works as", v: "Independent builder" },
  { k: "Largest project", v: "Tweak, YouTube automation" },
  { k: "Now piloting", v: "OWNPAY in a real phone shop" },
];

/**
 * About, staged like a title sequence: a giant name drifting behind, a portrait inside rotating
 * orbit rings with the nicknames circling it, an ID card whose values decode into place, and an
 * intro whose key phrases get marked as you read. Every motion has a calm reduced-motion state.
 */
export function AboutMe() {
  return (
    <section aria-labelledby="about" className="about relative overflow-hidden py-24 sm:py-32">
      <div className="about-bigname" aria-hidden="true" data-drift="-18">
        AHAMMAD ALI
      </div>

      <div className="container-x relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <h2 id="about" className="t-h2 text-text" data-split>
            About me
            <span className="node" aria-hidden="true" />
          </h2>

          <div className="about-portrait mt-12" data-portrait>
            <svg className="about-rings" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="190" className="ring ring-a" />
              <circle cx="200" cy="200" r="160" className="ring ring-b" />
              <circle cx="200" cy="200" r="132" className="ring ring-c" />
              <g className="ring-ticks">
                {Array.from({ length: 48 }).map((_, i) => (
                  <line key={i} x1="200" y1="4" x2="200" y2={i % 4 ? 10 : 18} transform={`rotate(${i * 7.5} 200 200)`} />
                ))}
              </g>
            </svg>
            <div className="about-photo">
              <Image
                src={site.photo}
                alt="Ahammad Ali (aLi), independent developer and AI automation engineer from Bangladesh"
                width={260}
                height={260}
                className="h-full w-full object-cover"
              />
              <span className="about-scan" aria-hidden="true" />
              <span className="corner tl" aria-hidden="true" />
              <span className="corner tr" aria-hidden="true" />
              <span className="corner bl" aria-hidden="true" />
              <span className="corner br" aria-hidden="true" />
            </div>
            <div className="orbit" aria-hidden="true">
              {["aLi", "Ali Bhai", "Ahammad Ali"].map((n, i) => (
                <span key={n} className="orbit-arm" style={{ ["--a" as string]: `${i * 120}deg` }}>
                  <span className="orbit-chip">
                    <i />
                    {n}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:pt-24">
          <p className="about-builds font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] tracking-tight text-text">
            I build{" "}
            <span className="rotator" aria-hidden="true">
              <span className="rotator-track">
                {[...BUILDS, BUILDS[0]].map((b, i) => (
                  <span key={i} className="text-accent">
                    {b}.
                  </span>
                ))}
              </span>
            </span>
            <span className="sr-only">AI agents, automation, video engines, desktop apps and real products.</span>
          </p>

          <div className="mt-8 space-y-5 text-[1.08rem] leading-8 text-text-2" data-marks>
            <p className="text-text">
              I&apos;m Ahammad Ali, an independent developer and technology enthusiast from Bangladesh. Most people call me{" "}
              <mark className="hl">aLi, or Ali Bhai</mark>. I build software, <mark className="hl">intelligent AI agents</mark>,
              automation systems, and creative digital products.
            </p>
            <p>
              My work sits at the intersection of software engineering, artificial intelligence, automation, and creative
              technology. I&apos;m particularly interested in building systems where{" "}
              <mark className="hl">multiple AI agents can collaborate</mark>, understand context, execute complex tasks, and
              work together as an intelligent digital team.
            </p>
            <p>
              I don&apos;t just experiment with AI tools. I explore how to connect them, extend them, and{" "}
              <mark className="hl">turn them into practical products</mark>.
            </p>
          </div>

          <dl className="idcard mt-10" data-rise>
            {FACTS.map((f) => (
              <div key={f.k} className="idcard-row">
                <dt>{f.k}</dt>
                <dd data-scramble>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
