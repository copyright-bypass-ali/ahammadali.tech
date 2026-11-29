import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { builtProjects } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";
import { LogoMark } from "./Logo";

/** Finished projects as a grid of cards; each image is a concept design, opened on its own page. */
export function BuiltGrid() {
  return (
    <ul className="built-grid" data-rise-inner>
      {builtProjects.map((p, i) => (
        <li key={p.slug}>
          <Link href={`/work/${p.slug}/`} className="built-card group" data-cursor="Open">
            <div className="built-media">
              {p.cover ? (
                <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="built-img" />
              ) : (
                <div className="built-fallback" aria-hidden="true">
                  <LogoMark className="h-10 w-auto text-text" animated title="aLi" />
                  <span>{p.name}</span>
                </div>
              )}
              <span className="built-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="built-body">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[0.8rem] text-text-3">{p.kind}</p>
                  <h3 className="t-h3 mt-1 text-[1.3rem] text-text">{p.name}</h3>
                </div>
                <span className="built-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <p className="mt-3 text-[0.95rem] leading-6 text-text-2">{p.summary}</p>
              <div className="mt-auto pt-5">
                <StatusBadge status={p.status} />
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
