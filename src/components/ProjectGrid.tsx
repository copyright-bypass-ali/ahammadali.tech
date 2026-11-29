"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { categories, projects, type ProjectCategory } from "@/data/projects";
import { StatusBadge } from "./StatusBadge";

type Filter = "All" | ProjectCategory;

// Card leans toward the pointer and a spotlight follows it. Skipped for touch and reduced motion.
function onTiltMove(e: React.PointerEvent<HTMLAnchorElement>) {
  if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--ry", `${(x - 0.5) * 5}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
}
function onTiltLeave(e: React.PointerEvent<HTMLAnchorElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...categories];
  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  return (
    <div>
      <div role="toolbar" aria-label="Filter projects" className="-mx-1 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length;
          const on = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`inline-flex h-9 items-center gap-2 rounded-full border px-4 text-[0.86rem] transition-colors ${
                on
                  ? "border-accent bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-text"
                  : "border-line text-text-2 hover:border-line-2 hover:text-text"
              }`}
            >
              {f}
              <span className={`font-mono text-[0.72rem] ${on ? "text-accent-2" : "text-text-3"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {list.length} projects
      </p>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {list.map((p, i) => {
          const feature = filter === "All" && i === 0;
          return (
            <li key={p.slug} className={feature ? "md:col-span-2" : ""}>
              <Link
                href={`/work/${p.slug}/`}
                onPointerMove={onTiltMove}
                onPointerLeave={onTiltLeave}
                className="tilt group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel p-6 hover:border-line-2 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--glow)" }}
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.82rem] text-text-3">{p.kind}</p>
                    <h3 className={`t-h3 mt-1.5 text-text ${feature ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.name}</h3>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-text-2 transition-colors group-hover:border-accent group-hover:text-text">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                <p className={`mt-4 text-text-2 ${feature ? "max-w-2xl text-[1.02rem] leading-7" : "leading-7"}`}>{p.summary}</p>

                {/* the project's flow, compressed into one line */}
                <ol className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[0.78rem] text-text-3" aria-label={p.flow.title}>
                  {p.flow.steps.map((s, idx) => (
                    <li key={s.label} className="flex items-center gap-2">
                      <span className="text-text-2">{s.label}</span>
                      {idx < p.flow.steps.length - 1 && <span aria-hidden="true" className="h-px w-4 bg-line-2" />}
                    </li>
                  ))}
                </ol>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                    {p.stack.slice(0, feature ? 8 : 4).map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <StatusBadge status={p.status} />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
