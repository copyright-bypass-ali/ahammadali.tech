"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Clock, Copy, Mail, Phone } from "lucide-react";
import { site } from "@/data/site";
import { FacebookIcon, GitHubIcon, WhatsAppIcon } from "./BrandIcons";

const KINDS = ["AI agent", "Automation", "Video engine", "Desktop app", "Web product", "Something else"];

/** Bangladesh local time, so people know whether Ali is awake. */
function useDhakaTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", hour12: true });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

export function ContactStudio() {
  const time = useDhakaTime();
  const [kind, setKind] = useState(KINDS[0]);
  const [idea, setIdea] = useState("");
  const [shown, setShown] = useState<string[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const primary = site.whatsapp[0];

  const brief = `Hi Ali, I found you on ahammadali.tech.\nI want to build: ${kind}.${idea.trim() ? `\n${idea.trim()}` : ""}`;
  const wa = `https://wa.me/${primary.number}?text=${encodeURIComponent(brief)}`;
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Project: ${kind}`)}&body=${encodeURIComponent(brief)}`;
  const mask = (label: string) => label.slice(0, 9) + label.slice(9).replace(/\d/g, "•");

  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {}
  };

  return (
    <div className="contact-grid">
      {/* ---------- brief composer ---------- */}
      <div className="cs-brief">
        <p className="cs-label">
          <span className="cs-step">01</span> What do you want to build?
        </p>
        <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Type of project">
          {KINDS.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} onClick={() => setKind(k)} className={`cs-chip ${kind === k ? "is-on" : ""}`}>
              {k}
            </button>
          ))}
        </div>

        <label className="cs-label mt-8 block" htmlFor="cs-idea">
          <span className="cs-step">02</span> One line about it <span className="text-text-3">(optional)</span>
        </label>
        <textarea
          id="cs-idea"
          rows={3}
          maxLength={400}
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="e.g. an agent that turns my daily sales sheet into a WhatsApp report"
          className="cs-input mt-3"
        />

        <p className="cs-label mt-8">
          <span className="cs-step">03</span> Send it
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-12 px-6 text-[0.95rem]" data-magnetic>
            <WhatsAppIcon className="h-5 w-5" />
            Send on WhatsApp
          </a>
          <a href={mail} className="btn btn-ghost h-12 px-6 text-[0.95rem]" data-magnetic>
            <Mail size={18} />
            Send by email
          </a>
        </div>

        <dl className="cs-meta mt-10">
          <div>
            <dt>Local time</dt>
            <dd>
              <Clock size={15} className="text-text-3" aria-hidden="true" />
              {time ?? "--:--"} <span className="text-text-3">in Bangladesh</span>
            </dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>English, Bangla</dd>
          </div>
        </dl>
      </div>

      {/* ---------- portrait card with every channel ---------- */}
      <div className="cs-card" data-contact-card>
        <div className="cs-photo" aria-hidden="true">
          <Image src="/photos/ali-night-wide.webp" alt="" width={754} height={764} sizes="(min-width: 1024px) 34rem, 100vw" className="h-full w-full object-cover" />
        </div>
        <div className="cs-card-inner">
          <div className="cs-id">
            <p className="font-display text-[1.6rem] font-semibold leading-none tracking-tight text-text">Ahammad Ali</p>
            <p className="mt-2 text-[0.85rem] text-text-2">aLi · AI agent developer · Bangladesh</p>
          </div>

          <ul className="cs-rows">
            {site.whatsapp.map((w, i) => {
              const open = shown.includes(w.number);
              return (
                <li key={w.number} className="cs-row">
                  <span className="cs-ic"><WhatsAppIcon className="h-[18px] w-[18px]" /></span>
                  <span className="cs-val">
                    <span className="cs-k">WhatsApp {i + 1}</span>
                    <span className="cs-v">
                      {open ? w.label : mask(w.label)}
                      {!open && (
                        <button type="button" className="cs-reveal" onClick={() => setShown((v) => [...v, w.number])}>
                          Show
                        </button>
                      )}
                    </span>
                  </span>
                  <span className="cs-acts">
                    <a href={`https://wa.me/${w.number}`} target="_blank" rel="noopener noreferrer" className="cs-act" aria-label={`Open WhatsApp chat ${i + 1}`}>
                      <ArrowUpRight size={16} />
                    </a>
                    <a href={`tel:+${w.number}`} className="cs-act" aria-label={`Call number ${i + 1}`}>
                      <Phone size={15} />
                    </a>
                    <button type="button" className="cs-act" onClick={() => copy(`+${w.number}`, w.number)} aria-label={`Copy number ${i + 1}`}>
                      {copied === w.number ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </span>
                </li>
              );
            })}
            <li className="cs-row">
              <span className="cs-ic"><Mail size={17} /></span>
              <a href={`mailto:${site.email}`} className="cs-val cs-link">
                <span className="cs-k">Email</span>
                <span className="cs-v">{site.email}</span>
              </a>
              <span className="cs-acts">
                <button type="button" className="cs-act" onClick={() => copy(site.email, "email")} aria-label="Copy email address">
                  {copied === "email" ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </span>
            </li>
            <li className="cs-row">
              <span className="cs-ic"><FacebookIcon className="h-[17px] w-[17px]" /></span>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="cs-val cs-link">
                <span className="cs-k">Facebook</span>
                <span className="cs-v">{site.facebookHandle}</span>
              </a>
              <span className="cs-acts"><ArrowUpRight size={16} className="text-text-3" aria-hidden="true" /></span>
            </li>
            <li className="cs-row">
              <span className="cs-ic"><GitHubIcon className="h-[17px] w-[17px]" /></span>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="cs-val cs-link">
                <span className="cs-k">GitHub</span>
                <span className="cs-v">@{site.githubHandle}</span>
              </a>
              <span className="cs-acts"><ArrowUpRight size={16} className="text-text-3" aria-hidden="true" /></span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
