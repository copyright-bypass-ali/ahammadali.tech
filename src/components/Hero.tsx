import { Fragment } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
import { HeroScene } from "./HeroScene";
import { LogoMark } from "./Logo";

const TITLE = ["Building", "Intelligent", "Systems", "for", "What’s", "Next"];

/** Cinematic opening: full-bleed real-time 3D, letterbox bars that open, a title card that rises word by word. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero relative isolate min-h-[100svh] overflow-hidden">
      <HeroScene />
      <div className="hero-shade pointer-events-none absolute inset-0 -z-0" aria-hidden="true" />
      <div className="letterbox letterbox-top" aria-hidden="true" />
      <div className="letterbox letterbox-bottom" aria-hidden="true" />

      <div className="hero-content container-x relative z-10 flex min-h-[100svh] flex-col justify-end pb-10 pt-24 sm:pb-12 lg:pb-14">
        <div className="max-w-[46rem]">
          <h1 id="hero-title">
            <span className="intro-fade flex items-center gap-3 text-[0.95rem] text-text-2" style={{ ["--d" as string]: "0.35s" }}>
              <span className="hero-badge" aria-hidden="true">
                <LogoMark className="h-[1.15rem] w-auto text-text" animated title="aLi" />
              </span>
              <span>
                <span className="font-display font-semibold tracking-[0.14em] text-text">AHAMMAD ALI</span> <span className="text-accent">aLi</span>
                <span className="block text-[0.82rem] text-text-3">AI agent developer and automation engineer</span>
              </span>
            </span>
            <span className="t-display mt-6 block text-[clamp(2.5rem,min(8.4vw,11svh),6.8rem)] text-text">
              {TITLE.map((w, i) => (
                <Fragment key={w}>
                  <span className="word-mask">
                    <span className="word" style={{ ["--d" as string]: `${0.55 + i * 0.08}s` }}>
                      {w}
                      {i === TITLE.length - 1 && <span className="node" aria-hidden="true" />}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
            </span>
          </h1>

          <p className="t-lead intro-fade mt-6 max-w-xl" style={{ ["--d" as string]: "1.15s" }}>
            I&apos;m AHAMMAD ALI — an independent developer exploring the intersection of AI, software engineering,
            intelligent automation, and creative technology.
          </p>

          <div className="intro-fade mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "1.3s" }}>
            <Link href="/#work" className="btn btn-primary">
              Explore my work
              <ArrowDown size={16} />
            </Link>
            <Link href="/#contact" className="btn btn-ghost">
              Let&apos;s connect
            </Link>
          </div>
        </div>

        <div
          className="intro-fade mt-10 flex items-end justify-between gap-6 border-t border-line pt-5 text-[0.82rem] text-text-3"
          style={{ ["--d" as string]: "1.5s" }}
        >
          <ul className="flex flex-wrap gap-x-5 gap-y-1" aria-label="Roles">
            {site.roles.map((r) => (
              <li key={r} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-[1px] bg-accent" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>
          <span className="scroll-cue hidden shrink-0 items-center gap-3 sm:flex" aria-hidden="true">
            Scroll
            <span className="scroll-cue-line" />
          </span>
        </div>
      </div>
    </section>
  );
}
