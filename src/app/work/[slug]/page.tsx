import Image from "next/image";
import { TweakPipeline } from "@/components/TweakPipeline";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { StatusBadge } from "@/components/StatusBadge";
import { JsonLd } from "@/components/JsonLd";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name} — ${p.kind}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { title: `${title} | AHAMMAD ALI`, description: p.summary, url: `/work/${p.slug}/`, type: "article" },
    twitter: { title: `${title} | AHAMMAD ALI`, description: p.summary },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: p.name,
        description: p.summary,
        url: `${site.url}/work/${p.slug}/`,
        programmingLanguage: p.stack,
        author: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, url: site.url },
        creativeWorkStatus: p.status,
        ...(p.link ? { sameAs: [p.link.href] } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
          { "@type": "ListItem", position: 3, name: p.name, item: `${site.url}/work/${p.slug}/` },
        ],
      },
    ],
  };

  return (
    <article className="pt-28 sm:pt-32">
      <JsonLd data={ld} />
      <div className="container-x">
        <nav aria-label="Breadcrumb">
          <Link href="/#work" className="inline-flex items-center gap-2 text-[0.9rem] text-text-2 hover:text-text">
            <ArrowLeft size={15} /> All projects
          </Link>
        </nav>

        <header className="mt-10 grid gap-10 border-b border-line pb-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-text-3">{p.kind}</p>
            <h1 className="t-display mt-3 text-[clamp(2.8rem,8vw,5.5rem)] text-text">
              {p.name}
              <span className="node" aria-hidden="true" />
            </h1>
            <p className="t-lead mt-6 max-w-2xl">{p.summary}</p>
          </div>
          <dl className="grid gap-4 rounded-2xl border border-line bg-panel p-6 text-[0.92rem]">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-text-3">Status</dt>
              <dd>
                <StatusBadge status={p.status} />
              </dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-text-3">Area</dt>
              <dd className="text-right text-text">{p.categories.join(", ")}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-text-3">Built by</dt>
              <dd className="text-right text-text">AHAMMAD ALI</dd>
            </div>
            {p.link && (
              <div className="border-t border-line pt-4">
                <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-center">
                  {p.link.label}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            )}
          </dl>
        </header>

        <div className="grid gap-14 py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <section aria-labelledby="idea">
            <h2 id="idea" className="t-h3 text-2xl text-text">
              The idea
            </h2>
            <p className="mt-4 text-[1.06rem] leading-8 text-text-2">{p.vision}</p>
            {p.note && <p className="mt-6 rounded-xl border border-line bg-panel px-4 py-3 text-[0.92rem] text-text-2">{p.note}</p>}
          </section>
          <section aria-labelledby="does">
            <h2 id="does" className="t-h3 text-2xl text-text">
              What it does
            </h2>
            <ul className="mt-4 grid gap-2.5">
              {p.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-3 text-text-2">
                  <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {p.cover && (
          <figure className="border-t border-line py-16">
            <div className="relative overflow-hidden rounded-2xl border border-line">
              <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.width} height={p.cover.height} sizes="(min-width: 1200px) 72rem, 100vw" className="h-auto w-full" priority />
              <span className="concept-tag">Concept design</span>
            </div>
            <figcaption className="mt-3 text-[0.88rem] text-text-3">
              Concept design for {p.name}. A visual direction, not a screenshot of a finished product.
            </figcaption>
          </figure>
        )}
        {p.slug === "tweak" && (
          <section aria-label="Tweak production loop, animated" className="border-t border-line py-16">
            <TweakPipeline id="case-tp" />
          </section>
        )}
        <section aria-labelledby="flow" className="border-t border-line py-16">
          <h2 id="flow" className="t-h3 text-2xl text-text">
            {p.flow.title}
          </h2>
          <ol className={`mt-8 grid gap-3 ${p.flow.steps.length > 6 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-flow-col md:auto-cols-fr"}`}>
            {p.flow.steps.map((s, i) => (
              <li key={s.label} className="relative rounded-xl border border-line bg-panel p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.75rem] text-accent-2">{String(i + 1).padStart(2, "0")}</span>
                  {i < p.flow.steps.length - 1 && p.flow.steps.length <= 6 && <ArrowRight size={15} className="hidden text-text-3 md:block" aria-hidden="true" />}
                </div>
                <h3 className="t-h3 mt-4 text-[1.1rem] text-text">{s.label}</h3>
                <p className="mt-2 text-[0.92rem] leading-6 text-text-2">{s.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {p.stack.length > 0 && (
        <section aria-labelledby="stack" className="border-t border-line py-16">
          <h2 id="stack" className="t-h3 text-2xl text-text">
            Technology
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <li key={t} className="tag h-9 px-3.5 text-[0.88rem]">
                {t}
              </li>
            ))}
          </ul>
        </section>
        )}

        <nav aria-label="Next project" className="border-t border-line py-14">
          <Link href={`/work/${next.slug}/`} className="group flex flex-wrap items-end justify-between gap-6">
            <span>
              <span className="text-text-3">Next project</span>
              <span className="t-h2 mt-2 block text-text transition-colors group-hover:text-accent-2">{next.name}</span>
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-line text-text-2 transition-colors group-hover:border-accent group-hover:text-text">
              <ArrowRight size={18} />
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
