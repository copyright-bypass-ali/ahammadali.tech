"use client";

import { useState } from "react";
import { Check, Copy, Phone } from "lucide-react";
import { site } from "@/data/site";
import { FacebookIcon, GitHubIcon, WhatsAppIcon } from "./BrandIcons";
import { Mail } from "lucide-react";

export function ContactOptions() {
  const [copied, setCopied] = useState<string | null>(null);
  const [shown, setShown] = useState<string[]>([]);
  const mask = (label: string) => label.slice(0, 9) + label.slice(9).replace(/\d/g, "•");

  const copy = async (num: string) => {
    try {
      await navigator.clipboard.writeText(`+${num}`);
      setCopied(num);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {}
  };

  return (
    <div className="grid gap-3">
      {site.whatsapp.map((w) => (
        <div key={w.number} className="rounded-2xl border border-line bg-panel p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[0.8rem] text-text-3">WhatsApp and phone</p>
              <p className="mt-1 flex items-center gap-3 font-display text-xl tracking-tight text-text">
                {shown.includes(w.number) ? w.label : mask(w.label)}
                {!shown.includes(w.number) && (
                  <button
                    type="button"
                    onClick={() => setShown((v) => [...v, w.number])}
                    className="font-sans text-[0.8rem] tracking-normal text-accent-2 underline underline-offset-4 hover:text-text"
                  >
                    Show number
                  </button>
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${w.number}?text=${encodeURIComponent("Hi Ali, I found you on ahammadali.tech.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary h-10 px-4 text-[0.86rem]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Message on WhatsApp
              </a>
              <a href={`tel:+${w.number}`} className="btn btn-ghost h-10 px-3.5 text-[0.86rem]" aria-label="Call this number">
                <Phone size={15} />
                Call
              </a>
              <button
                type="button"
                onClick={() => copy(w.number)}
                className="btn btn-ghost h-10 px-3.5 text-[0.86rem]"
                aria-label="Copy this number"
              >
                {copied === w.number ? <Check size={15} /> : <Copy size={15} />}
                {copied === w.number ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      ))}
      <a
        href={`mailto:${site.email}`}
        className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-line-2"
      >
        <div className="min-w-0">
          <p className="text-[0.8rem] text-text-3">Email</p>
          <p className="mt-1 truncate font-display text-xl tracking-tight text-text">{site.email}</p>
        </div>
        <Mail className="h-6 w-6 shrink-0 text-text-2 transition-colors group-hover:text-text" aria-hidden="true" />
      </a>
      <div className="grid gap-3 sm:grid-cols-2">
      <a
        href={site.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-line-2"
      >
        <div className="min-w-0">
          <p className="text-[0.8rem] text-text-3">Facebook</p>
          <p className="mt-1 truncate font-display text-xl tracking-tight text-text">{site.facebookHandle}</p>
        </div>
        <FacebookIcon className="h-6 w-6 shrink-0 text-text-2 transition-colors group-hover:text-text" />
      </a>
      <a
        href={site.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-line-2"
      >
        <div className="min-w-0">
          <p className="text-[0.8rem] text-text-3">GitHub</p>
          <p className="mt-1 truncate font-display text-xl tracking-tight text-text">@{site.githubHandle}</p>
        </div>
        <GitHubIcon className="h-6 w-6 shrink-0 text-text-2 transition-colors group-hover:text-text" />
      </a>
      </div>
    </div>
  );
}
