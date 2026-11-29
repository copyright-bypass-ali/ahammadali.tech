"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

export const PHOTOS = [
  { src: "/gallery/denim.webp", thumb: "/gallery/denim-thumb.webp", w: 933, h: 1400, alt: "AHAMMAD ALI (aLi) in a denim jacket" },
  { src: "/gallery/argentina.webp", thumb: "/gallery/argentina-thumb.webp", w: 977, h: 1400, alt: "AHAMMAD ALI (aLi) in an Argentina number 10 jersey and scarf" },
  { src: "/gallery/kurta.webp", thumb: "/gallery/kurta-thumb.webp", w: 960, h: 960, alt: "AHAMMAD ALI (aLi) in a blue kurta on a motorbike" },
  { src: "/gallery/night.webp", thumb: "/gallery/night-thumb.webp", w: 754, h: 764, alt: "AHAMMAD ALI (aLi) at night, dressed in black" },
  { src: "/gallery/portrait.webp", thumb: "/gallery/portrait-thumb.webp", w: 1080, h: 1080, alt: "Portrait of AHAMMAD ALI (aLi)" },
];

const EVENT = "open-gallery";

/** Any button anywhere can open the gallery by calling this. */
export function openGallery(index = 0) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: index }));
}

export function GalleryButton({ className = "", label = "Gallery", labelClass = "" }: { className?: string; label?: string; labelClass?: string }) {
  return (
    <button type="button" className={className} onClick={() => openGallery(0)} aria-haspopup="dialog" aria-label={labelClass ? label : undefined}>
      <Images size={16} aria-hidden="true" />
      <span className={labelClass}>{label}</span>
    </button>
  );
}

/**
 * Photo gallery: real photos of Ali, kept out of the landing page and shown only here.
 * A floating button opens it from anywhere; Esc closes, arrow keys move, focus stays inside.
 */
export function Gallery() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const [fab, setFab] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const n = PHOTOS.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  // the floating button waits until the hero is behind you (the header button covers the hero)
  useEffect(() => {
    const on = () => setFab(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      returnTo.current = document.activeElement as HTMLElement;
      setI(Number((e as CustomEvent).detail) || 0);
      setOpen(true);
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("gallery-open");
    dialog.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialog.current) {
        const f = [...dialog.current.querySelectorAll<HTMLElement>("button")];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.classList.remove("gallery-open");
      returnTo.current?.focus?.();
    };
  }, [open, go]);

  // swipe on touch screens
  const startX = useRef<number | null>(null);

  const p = PHOTOS[i];
  return (
    <>
      <button type="button" className={`gallery-fab ${fab ? "is-on" : ""}`} tabIndex={fab ? 0 : -1} onClick={() => openGallery(0)} aria-haspopup="dialog" aria-label="Open photo gallery" data-cursor="Photos">
        <span className="gallery-fab-stack" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="gallery-fab-label">Gallery</span>
      </button>

      {open && (
        <div
          ref={dialog}
          className="gallery"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery"
          data-lenis-prevent
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="gallery-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="gallery-top">
            <p className="gallery-title">
              <span className="text-text">Gallery</span>
              <span className="font-mono text-text-3">
                {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
            </p>
            <button type="button" className="gallery-btn" onClick={() => setOpen(false)} aria-label="Close gallery" data-autofocus>
              <X size={20} />
            </button>
          </div>

          <figure className="gallery-stage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={p.src} src={p.src} width={p.w} height={p.h} alt={p.alt} className="gallery-img" draggable={false} />
            <figcaption className="sr-only">{p.alt}</figcaption>
          </figure>

          <button type="button" className="gallery-btn gallery-prev" onClick={() => go(-1)} aria-label="Previous photo">
            <ChevronLeft size={22} />
          </button>
          <button type="button" className="gallery-btn gallery-next" onClick={() => go(1)} aria-label="Next photo">
            <ChevronRight size={22} />
          </button>

          <div className="gallery-thumbs" role="group" aria-label="All photos">
            {PHOTOS.map((t, k) => (
              <button key={t.src} type="button" className={`gallery-thumb ${k === i ? "is-on" : ""}`} onClick={() => setI(k)} aria-label={`Photo ${k + 1}`} aria-current={k === i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.thumb} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
