"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/lib/scrollTop";

/** Appears after 60% of the page is scrolled: an arrow inside a ring that fills with your progress. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setPct(p);
      setShow(p > 0.6);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  const C = 2 * Math.PI * 22;
  return (
    <button type="button" className={`totop ${show ? "is-on" : ""}`} onClick={scrollToTop} aria-label="Back to top" tabIndex={show ? 0 : -1} data-cursor="Top">
      <svg className="totop-ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" className="totop-track" />
        <circle cx="24" cy="24" r="22" className="totop-fill" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} />
      </svg>
      <ArrowUp size={18} className="totop-arrow" aria-hidden="true" />
    </button>
  );
}
