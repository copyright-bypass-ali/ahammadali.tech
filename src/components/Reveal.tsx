"use client";

import { useEffect } from "react";

/**
 * Adds .in to every .reveal / .wipe element once it scrolls into view. One observer for the page.
 * A .wipe starts fully clipped, which the observer would see as zero area, so its parent is watched instead.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in), .wipe:not(.in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const targets = new Map<Element, HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            targets.get(e.target)?.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    els.forEach((el) => {
      const watch = el.classList.contains("wipe") && el.parentElement ? el.parentElement : el;
      targets.set(watch, el);
      io.observe(watch);
    });
    return () => io.disconnect();
  });
  return null;
}
