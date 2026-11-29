"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/site";
import { Wordmark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { GalleryButton } from "./Gallery";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-line bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="AHAMMAD ALI, home" className="rounded-md" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-[0.9rem] text-text-2 transition-colors hover:bg-panel hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <GalleryButton className="gallery-pill inline-flex" labelClass="hidden md:inline" />
          <ThemeToggle />
          <Link href="/#contact" className="btn btn-primary hidden h-10 px-4 text-[0.88rem] sm:inline-flex">
            Let&apos;s connect
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-text lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x py-6">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-2xl tracking-tight text-text"
                >
                  {item.label}
                  <span className="h-2 w-2 rounded-[2px] bg-accent" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <span onClick={() => setOpen(false)}>
            <GalleryButton className="btn btn-ghost mt-8 w-full justify-center" label="Open photo gallery" />
          </span>
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-3 w-full justify-center">
            Let&apos;s connect
          </Link>
        </nav>
      </div>
    </header>
  );
}
