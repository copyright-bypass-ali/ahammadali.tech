import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects as projects } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";
import { FlowPreview } from "./FlowPreview";

/**
 * Featured projects as a film reel: on wide screens the section pins and the panels slide sideways
 * as you scroll (driven by MotionRoot). On phones, or with reduced motion, they simply stack.
 */
export function ProjectReel() {
  const total = String(projects.length).padStart(2, "0");
  return (
    <div className="reel" data-reel>
      <div className="reel-track" data-reel-track>
        {projects.map((p, i) => (
          <article key={p.slug} className="reel-panel" data-reel-panel>
            <Link href={`/work/${p.slug}/`} className="reel-card group" data-cursor="Open">
              <div className="flex items-start justify-between gap-4">
                <span className="reel-index" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                  <span className="text-text-3">/{total}</span>
                </span>
                <StatusBadge status={p.status} />
              </div>

              <div className="reel-preview" data-reel-preview>
                {p.cover ? (
                  <div className="reel-cover">
                    <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} sizes="(min-width: 900px) 60vw, 92vw" className="h-full w-full object-cover" />
                    <span className="concept-tag">Concept design</span>
                  </div>
                ) : (
                  <FlowPreview steps={p.flow.steps} id={p.slug} />
                )}
              </div>

              <div className="mt-auto grid shrink-0 gap-4 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="text-[0.82rem] text-text-3">{p.kind}</p>
                  <h3 className="reel-name mt-1">{p.name}</h3>
                  <p className="t-clamp mt-3 max-w-xl leading-7 text-text-2">{p.summary}</p>
                </div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line-2 text-text transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <ArrowUpRight size={20} />
                  <span className="sr-only">Read about {p.name}</span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className="reel-progress" aria-hidden="true">
        <span data-reel-bar />
      </div>
    </div>
  );
}
