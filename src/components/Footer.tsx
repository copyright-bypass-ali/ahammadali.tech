import Link from "next/link";
import { nav, site } from "@/data/site";
import { projects } from "@/data/projects";
import { LogoMark } from "./Logo";
import { FacebookIcon, GitHubIcon } from "./BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <LogoMark className="h-9 w-auto text-text" animated />
          <p className="mt-5 font-display text-[0.8rem] font-semibold tracking-[0.18em] text-text">AHAMMAD ALI</p>
          <p className="mt-2 max-w-xs text-[0.92rem] leading-6 text-text-2">
            Independent developer. AI automation engineer. Systems builder. {site.tagline}
          </p>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-[0.9rem] text-text-2 hover:text-text"
          >
            <GitHubIcon className="h-4 w-4" /> github.com/{site.githubHandle}
          </a>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center gap-2 text-[0.9rem] text-text-2 hover:text-text"
          >
            <FacebookIcon className="h-4 w-4" /> facebook.com/{site.facebookHandle}
          </a>
          <a href={`mailto:${site.email}`} className="mt-2 flex items-center gap-2 text-[0.9rem] text-text-2 hover:text-text">
            <span className="grid h-4 w-4 place-items-center" aria-hidden="true">@</span> {site.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="text-[0.82rem] text-text-3">Site</p>
          <ul className="mt-3 grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-[0.92rem] text-text-2 hover:text-text">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Projects">
          <p className="text-[0.82rem] text-text-3">Projects</p>
          <ul className="mt-3 grid gap-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}/`} className="text-[0.92rem] text-text-2 hover:text-text">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-x" aria-hidden="true">
        <LogoMark className="endcard-mark mx-auto block h-auto w-full max-w-3xl pt-10" animated />
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-6 text-[0.82rem] text-text-3">
          <p>© {year} AHAMMAD ALI. Built and run from {site.location}.</p>
          <p>{site.motto}</p>
        </div>
      </div>
    </footer>
  );
}
