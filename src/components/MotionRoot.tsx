"use client";

import { useEffect } from "react";

/**
 * The site's motion engine. Loads GSAP + ScrollTrigger + Lenis after first paint and wires every
 * scroll-driven scene from data attributes in the markup:
 *
 *  smooth scroll (Lenis)            whole page
 *  [data-split]                     section titles: letters rise in when they enter
 *  [data-manifesto]                 pinned title sequence, scrubbed by scroll
 *  [data-reel]                      pinned horizontal project reel (wide screens)
 *  [data-curtain]                   section opens out of a rounded card as it arrives
 *  [data-rise] > *                  list items rise in batches
 *  [data-draw] path                 lines draw themselves with scroll
 *  .hero-content                    hero title card drifts away and blurs on exit
 *  [data-marquee]                   endless credits band that speeds up and skews with scroll velocity
 *  .btn, [data-magnetic]            magnetic hover
 *  cursor                           custom cursor with a label over cards (fine pointers only)
 *
 * With prefers-reduced-motion nothing is pinned or animated and every element stays in its final state.
 */
export function MotionRoot() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // freeze looping SVG graphics on their finished frame
      document.querySelectorAll<SVGSVGElement>("svg").forEach((svg) => {
        svg.pauseAnimations?.();
        svg.setCurrentTime?.(18.5);
      });
      return;
    }
    let cleanup = () => {};
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      document.documentElement.classList.add("motion");

      /* ---------- smooth scroll ---------- */
      const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 }, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const portraitOffs: Array<() => void> = [];
      const ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        /* ---------- split titles ---------- */
        document.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
          const chars = splitChars(el);
          gsap.fromTo(
            chars,
            { yPercent: 115, rotate: 7 },
            {
              yPercent: 0,
              rotate: 0,
              duration: 1,
              ease: "expo.out",
              stagger: 0.022,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
          const node = el.querySelector(".node");
          if (node) gsap.from(node, { scale: 0, rotate: 90, duration: 0.8, delay: 0.5, ease: "back.out(3)", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });

        /* ---------- hero exit ---------- */
        const hero = document.querySelector<HTMLElement>(".hero");
        if (hero) {
          gsap.to(".hero-content", {
            yPercent: -18,
            opacity: 0,
            filter: "blur(10px)",
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom 20%", scrub: true },
          });
        }

        /* ---------- credits band with scroll velocity ---------- */
        document.querySelectorAll<HTMLElement>("[data-marquee]").forEach((track) => {
          const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
          const skew = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3" });
          ScrollTrigger.create({
            trigger: track,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const v = self.getVelocity();
              loop.timeScale(1 + Math.min(Math.abs(v) / 180, 6) * (v < 0 ? -1 : 1));
              skew(gsap.utils.clamp(-12, 12, v / -260));
            },
            onLeave: () => loop.timeScale(1),
          });
          ScrollTrigger.addEventListener("scrollEnd", () => {
            gsap.to(loop, { timeScale: 1, duration: 0.6 });
            skew(0);
          });
        });

        /* ---------- manifesto: pinned title sequence ---------- */
        const man = document.querySelector<HTMLElement>("[data-manifesto]");
        if (man) {
          man.querySelectorAll<HTMLElement>("[data-split-chars]").forEach((s) => splitChars(s));
          man.classList.add("is-motion");
          const q = (s: string) => man.querySelector(`[data-m="${s}"]`);
          const chars = (s: string) => man.querySelectorAll(`[data-m="${s}"] .ch`);
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: man, start: "top top", end: "+=320%", scrub: 0.8, pin: true, anticipatePin: 1 },
          });
          tl.from(".m-grid", { scale: 1.6, opacity: 0, duration: 1.5, ease: "none" }, 0)
            .from(chars("a"), { yPercent: 120, rotateX: -80, opacity: 0, stagger: 0.03, duration: 0.8 }, 0)
            .to(q("a"), { yPercent: -60, scale: 0.7, opacity: 0, filter: "blur(8px)", duration: 1 }, 1.6)
            .from(chars("b"), { xPercent: (i) => (i % 2 ? 1 : -1) * 260, opacity: 0, rotate: (i) => (i % 2 ? 40 : -40), stagger: 0.025, duration: 0.9 }, 1.8)
            .fromTo(q("fill"), { scale: 0, rotate: 45 }, { scale: 1, rotate: 0, duration: 1.4, ease: "power2.inOut" }, 3.1)
            .to(q("b"), { scale: 1.8, opacity: 0, duration: 0.9 }, 3.2)
            .from(chars("c"), { yPercent: 140, opacity: 0, stagger: 0.04, duration: 0.8 }, 4.1)
            .to({}, { duration: 0.8 });
        }

        /* ---------- project reel (wide screens only) ---------- */
        mm.add("(min-width: 900px)", () => {
          const reel = document.querySelector<HTMLElement>("[data-reel]");
          const track = document.querySelector<HTMLElement>("[data-reel-track]");
          if (!reel || !track) return;
          reel.classList.add("is-motion");
          const dist = () => track.scrollWidth - window.innerWidth + 48;
          const move = gsap.to(track, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: reel,
              start: "top top",
              end: () => "+=" + dist(),
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
          gsap.to("[data-reel-bar]", { scaleX: 1, ease: "none", scrollTrigger: { trigger: reel, start: "top top", end: () => "+=" + dist(), scrub: true } });
          gsap.utils.toArray<HTMLElement>("[data-reel-panel]").forEach((panel) => {
            const preview = panel.querySelector("[data-reel-preview]");
            const name = panel.querySelector(".reel-name");
            gsap.fromTo(
              panel,
              { rotateY: -14, scale: 0.88, opacity: 0.35 },
              { rotateY: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: move, start: "left right", end: "left 35%", scrub: true } },
            );
            if (preview) gsap.fromTo(preview, { xPercent: 18 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: panel, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
            if (name) gsap.fromTo(name, { xPercent: 30, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "power2.out", scrollTrigger: { trigger: panel, containerAnimation: move, start: "left 85%", end: "left 40%", scrub: true } });
          });
          return () => reel.classList.remove("is-motion");
        });

        /* ---------- section curtains ---------- */
        mm.add("(min-width: 640px)", () => {
          gsap.utils.toArray<HTMLElement>("[data-curtain]").forEach((sec) => {
            gsap.fromTo(
              sec,
              { clipPath: "inset(7% 4% 0% 4% round 36px)" },
              { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "top 25%", scrub: true } },
            );
          });
        });

        /* ---------- batches that rise ---------- */
        document.querySelectorAll<HTMLElement>("[data-rise]").forEach((group) => {
          const items = Array.from(group.children);
          gsap.set(items, { y: 70, opacity: 0, rotateX: -18, transformPerspective: 900 });
          ScrollTrigger.batch(items, {
            start: "top 92%",
            once: true,
            onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: "expo.out", stagger: 0.08 }),
          });
        });

        /* ---------- self-drawing lines ---------- */
        document.querySelectorAll<SVGElement>("[data-draw]").forEach((svg) => {
          const paths = svg.querySelectorAll<SVGPathElement>("path, line, polyline");
          paths.forEach((p) => p.setAttribute("pathLength", "1"));
          gsap.fromTo(paths, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.08, scrollTrigger: { trigger: svg.closest("svg") ?? svg, start: "top 80%", once: true } });
        });

        /* ---------- big quote parallax ---------- */
        gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
          gsap.fromTo(el, { yPercent: Number(el.dataset.float) || 20 }, { yPercent: -(Number(el.dataset.float) || 20), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });

        /* ---------- page scroll progress ---------- */
        const bar = document.createElement("div");
        bar.className = "scroll-progress";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);
        gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

        /* ---------- giant drifting words ---------- */
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
          const d = Number(el.dataset.drift) || -15;
          gsap.fromTo(el, { xPercent: 0 }, { xPercent: d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });

        /* ---------- marker highlights ---------- */
        gsap.utils.toArray<HTMLElement>("[data-marks]").forEach((el) => {
          ScrollTrigger.create({ trigger: el, start: "top 75%", once: true, onEnter: () => el.classList.add("in") });
        });

        /* ---------- values that decode into place ---------- */
        gsap.utils.toArray<HTMLElement>("[data-scramble]").forEach((el, i) => {
          const final = el.textContent ?? "";
          el.setAttribute("aria-label", final);
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => scramble(el, final, 0.25 + (i % 6) * 0.12),
          });
        });

        /* ---------- inner rises for gridded lists ---------- */
        document.querySelectorAll<HTMLElement>("[data-rise-inner]").forEach((list) => {
          Array.from(list.children).forEach((li, i) => {
            const parts = Array.from(li.children);
            gsap.from(parts, {
              y: 40,
              opacity: 0,
              duration: 0.9,
              ease: "expo.out",
              stagger: 0.07,
              delay: (i % 3) * 0.1,
              scrollTrigger: { trigger: li, start: "top 90%", once: true },
            });
          });
        });
        document.querySelectorAll<HTMLElement>("[data-rise-deep]").forEach((wrap) => {
          const groups = wrap.firstElementChild ? Array.from(wrap.firstElementChild.children) : [];
          groups.forEach((g) => {
            gsap.from(g.querySelectorAll("li, p, h3"), {
              y: 26,
              opacity: 0,
              duration: 0.8,
              ease: "expo.out",
              stagger: 0.025,
              scrollTrigger: { trigger: g, start: "top 88%", once: true },
            });
          });
        });

        /* ---------- big graphics arrive in perspective ---------- */
        gsap.utils.toArray<HTMLElement>("[data-pipeline]").forEach((el) => {
          gsap.fromTo(el, { rotateX: 24, scale: 0.86, opacity: 0.2, transformPerspective: 1400, transformOrigin: "50% 100%" }, { rotateX: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 35%", scrub: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-portrait]").forEach((el) => {
          const rings = el.querySelector('[data-depth="rings"]');
          const fig = el.querySelector('[data-depth="figure"]');
          const glow = el.querySelector(".about-glow");
          const st = { trigger: el, start: "top bottom", end: "center 55%", scrub: true };
          if (rings) gsap.fromTo(rings, { scale: 0.6, rotate: -90, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, ease: "none", scrollTrigger: st });
          if (glow) gsap.fromTo(glow, { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: st });
          if (fig) {
            gsap.fromTo(fig, { yPercent: 22, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: st });
            // after it lands, the figure drifts a little faster than the rings: depth
            gsap.to(fig, { y: -40, ease: "none", scrollTrigger: { trigger: el, start: "center 55%", end: "bottom top", scrub: true } });
          }
          // pointer depth: figure and rings slide in opposite directions
          if (window.matchMedia("(pointer: fine)").matches && fig && rings) {
            const fx = gsap.quickTo(fig, "x", { duration: 0.8, ease: "power3" });
            const rx = gsap.quickTo(rings, "x", { duration: 0.8, ease: "power3" });
            const ry = gsap.quickTo(rings, "y", { duration: 0.8, ease: "power3" });
            const onMove = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              if (r.bottom < 0 || r.top > window.innerHeight) return;
              const nx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
              const ny = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
              fx(nx * 26);
              rx(nx * -18);
              ry(ny * -14);
            };
            window.addEventListener("pointermove", onMove);
            portraitOffs.push(() => window.removeEventListener("pointermove", onMove));
          }
        });

        /* ---------- hero cut-out: depth on scroll ---------- */
        const heroFig = document.querySelector("[data-hero-figure] img");
        if (heroFig && hero) gsap.to(heroFig, { yPercent: -10, scale: 1.06, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });

        /* ---------- film strip: drift + frames open ---------- */
        document.querySelectorAll<HTMLElement>("[data-strip]").forEach((rail) => {
          const track = rail.firstElementChild as HTMLElement | null;
          if (!track) return;
          const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
          gsap.fromTo(track, { x: () => dist() * 0.15 }, { x: () => -dist() * 0.85, ease: "none", scrollTrigger: { trigger: rail, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
          rail.querySelectorAll<HTMLElement>("[data-frame]").forEach((f, i) => {
            gsap.fromTo(f.querySelector(".frame-img"), { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, delay: i * 0.12, ease: "expo.inOut", scrollTrigger: { trigger: rail, start: "top 75%", once: true }, onComplete: () => f.classList.add("in") });
          });
        });

        /* ---------- contact card ---------- */
        gsap.utils.toArray<HTMLElement>("[data-contact-card]").forEach((card) => {
          gsap.fromTo(card, { y: 80, rotateX: 12, opacity: 0, transformPerspective: 1200 }, { y: 0, rotateX: 0, opacity: 1, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 85%", once: true } });
          const img = card.querySelector(".cs-photo img");
          if (img) gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
          card.querySelectorAll(".cs-row").forEach((row, i) => gsap.from(row, { x: 30, opacity: 0, duration: 0.8, delay: 0.3 + i * 0.07, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 85%", once: true } }));
        });

        /* ---------- footer end card ---------- */
        const end = document.querySelector(".endcard-mark");
        if (end) gsap.fromTo(end, { yPercent: 40, scale: 0.85 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: end, start: "top bottom", end: "bottom bottom", scrub: true } });
      });

      /* ---------- pointer: magnetic buttons + cursor ---------- */
      const fine = window.matchMedia("(pointer: fine)").matches;
      const offs: Array<() => void> = [];
      if (fine) {
        document.querySelectorAll<HTMLElement>(".btn, [data-magnetic]").forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          offs.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });

        const cur = document.createElement("div");
        cur.className = "cursor";
        cur.setAttribute("aria-hidden", "true");
        cur.innerHTML = '<span class="cursor-label"></span>';
        document.body.appendChild(cur);
        const label = cur.firstElementChild as HTMLElement;
        const cx = gsap.quickTo(cur, "x", { duration: 0.45, ease: "power3" });
        const cy = gsap.quickTo(cur, "y", { duration: 0.45, ease: "power3" });
        const onMove = (e: PointerEvent) => {
          cx(e.clientX);
          cy(e.clientY);
          const t = e.target as HTMLElement | null;
          const card = t?.closest<HTMLElement>("[data-cursor]");
          const link = t?.closest("a, button, summary, [role=button]");
          cur.classList.toggle("is-label", !!card);
          cur.classList.toggle("is-link", !card && !!link);
          label.textContent = card?.dataset.cursor ?? "";
        };
        const onLeave = () => cur.classList.add("is-hidden");
        const onEnter = () => cur.classList.remove("is-hidden");
        window.addEventListener("pointermove", onMove);
        document.documentElement.addEventListener("pointerleave", onLeave);
        document.documentElement.addEventListener("pointerenter", onEnter);
        document.documentElement.classList.add("has-cursor");
        offs.push(() => {
          window.removeEventListener("pointermove", onMove);
          document.documentElement.removeEventListener("pointerleave", onLeave);
          document.documentElement.removeEventListener("pointerenter", onEnter);
          document.documentElement.classList.remove("has-cursor");
          cur.remove();
        });
      }

      // fonts change line widths; measure pins again once they are in
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      cleanup = () => {
        offs.forEach((f) => f());
        portraitOffs.forEach((f) => f());
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        document.documentElement.classList.remove("motion");
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
  return null;
}

/** Decodes a value into place through random glyphs. */
function scramble(el: HTMLElement, final: string, delay: number) {
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+/<>";
  const start = performance.now() + delay * 1000;
  const dur = 700;
  const step = (now: number) => {
    const t = Math.max(0, Math.min(1, (now - start) / dur));
    const shown = Math.floor(t * final.length);
    let out = final.slice(0, shown);
    for (let i = shown; i < final.length; i++) out += final[i] === " " ? " " : glyphs[(Math.random() * glyphs.length) | 0];
    el.textContent = out;
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = final;
  };
  requestAnimationFrame(step);
}

/** Wraps each letter of an element's text in spans (words kept together), keeping child elements. */
function splitChars(el: HTMLElement): HTMLElement[] {
  if (el.dataset.splitDone) return Array.from(el.querySelectorAll<HTMLElement>(".ch"));
  el.dataset.splitDone = "1";
  if (!el.getAttribute("aria-label") && !el.closest("[aria-hidden=true]")) el.setAttribute("aria-label", el.textContent?.trim() ?? "");
  const out: HTMLElement[] = [];
  Array.from(el.childNodes).forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const frag = document.createDocumentFragment();
    (node.textContent ?? "").split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(" "));
        return;
      }
      const w = document.createElement("span");
      w.className = "wd";
      w.setAttribute("aria-hidden", "true");
      for (const c of part) {
        const s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        w.appendChild(s);
        out.push(s);
      }
      frag.appendChild(w);
    });
    node.replaceWith(frag);
  });
  return out;
}
