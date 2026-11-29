"use client";

import { useEffect } from "react";

/**
 * One scroll loop for the scroll-linked effects:
 *  [data-words]    sets --p (0..1) so each word lights up in turn
 *  [data-parallax] drifts vertically by its data-parallax factor
 * With reduced motion every effect is shown in its finished state.
 */
export function ScrollFX() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = Array.from(document.querySelectorAll<HTMLElement>("[data-words]"));
    const para = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));

    if (reduced) {
      words.forEach((w) => w.style.setProperty("--p", "1"));
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const w of words) {
        const r = w.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        w.style.setProperty("--p", p.toFixed(3));
      }
      for (const el of para) {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const f = Number(el.dataset.parallax) || 0.1;
        el.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * -f).toFixed(1)}px,0)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
