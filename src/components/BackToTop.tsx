"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

/** The aLi mark as a back-to-top button; it appears once you have scrolled past the hero. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.9);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      type="button"
      className={`totop ${show ? "is-on" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      data-cursor="Top"
    >
      <LogoMark className="h-5 w-auto text-text" animated title="Back to top" />
    </button>
  );
}
