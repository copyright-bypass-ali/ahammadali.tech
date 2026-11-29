"use client";

import Link from "next/link";
import { useState } from "react";
import { skillGroups } from "@/data/skills";
import { getProject } from "@/data/projects";

export function SkillMap() {
  const [hover, setHover] = useState<{ group: string; skill: string } | null>(null);

  return (
    <div className="divide-y divide-line border-y border-line">
      {skillGroups.map((g) => {
        const current = hover?.group === g.id ? g.skills.find((s) => s.name === hover.skill) : undefined;
        const used = current?.usedIn?.map((slug) => getProject(slug)).filter(Boolean) ?? [];
        return (
          <section key={g.id} aria-labelledby={`sk-${g.id}`} className="grid gap-6 py-8 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-10">
            <div>
              <h3 id={`sk-${g.id}`} className="t-h3 text-xl text-text">
                {g.title}
              </h3>
              <p className="mt-2 text-[0.92rem] leading-6 text-text-2">{g.blurb}</p>
            </div>
            <div>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s) => {
                  const n = s.usedIn?.length ?? 0;
                  const on = hover?.group === g.id && hover.skill === s.name;
                  return (
                    <li key={s.name}>
                      <button
                        type="button"
                        onMouseEnter={() => setHover({ group: g.id, skill: s.name })}
                        onFocus={() => setHover({ group: g.id, skill: s.name })}
                        aria-describedby={`sk-use-${g.id}`}
                        className={`group inline-flex h-10 items-center gap-2.5 rounded-xl border px-3.5 text-[0.9rem] transition-colors ${
                          on ? "border-accent bg-panel-2 text-text" : "border-line bg-panel text-text-2 hover:text-text"
                        }`}
                      >
                        {s.name}
                        {n > 0 && (
                          <span className="flex gap-[3px]" aria-hidden="true">
                            {Array.from({ length: n }).map((_, i) => (
                              <span
                                key={i}
                                className="h-[5px] w-[5px] rounded-[1px] transition-colors duration-300"
                                style={{
                                  background: on ? "var(--accent)" : "var(--line-2)",
                                  transitionDelay: on ? `${i * 70}ms` : "0ms",
                                }}
                              />
                            ))}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p id={`sk-use-${g.id}`} className="mt-3 min-h-6 text-[0.84rem] text-text-3" aria-live="polite">
                {current ? (
                  used.length ? (
                    <>
                      {current.name} shows up in{" "}
                      {used.map((p, i) => (
                        <span key={p!.slug}>
                          <Link href={`/work/${p!.slug}/`} className="text-text-2 underline decoration-line-2 underline-offset-4 hover:text-text">
                            {p!.name}
                          </Link>
                          {i < used.length - 2 ? ", " : i === used.length - 2 ? " and " : ""}
                        </span>
                      ))}
                      .
                    </>
                  ) : (
                    <>{current.name} is part of my toolkit outside the projects listed here.</>
                  )
                ) : null}
              </p>
            </div>
          </section>
        );
      })}
    </div>
  );
}
