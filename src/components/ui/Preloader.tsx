"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, type AnimationPlaybackControls } from "framer-motion";
import { brand } from "@/lib/content";
import { useLenis } from "@/components/providers/SmoothScroll";
import { introSessionKey, signalIntro } from "@/lib/intro";

/*
 * Gooey preloader, adapted from the Annnimate starter pack (gooey-preloader).
 * A few blobs swirl in and melt into one disc while the counter rolls to 100 and the Prarambh
 * mark fades in on the disc. Then, exactly as in the original: the page (which sits above the
 * loader) fades in inside a circle the size of the disc, the circle grows from the centre of the
 * screen until it covers everything, the hero's globe settles from 1.3x, and the headline rises.
 * Ported from GSAP to framer-motion's animate(): the two Annnimate eases are plain cubic-beziers.
 * It waits for the page's eager images (lazy ones load on scroll), with a minimum time so it
 * never just flashes and a maximum so a slow image can't hold the page hostage.
 */

const SVG_NS = "http://www.w3.org/2000/svg";
const EASE = [0.3, 0.9, 0.1, 1] as const; // "annnimate"
const EASE_IN_OUT = [0.7, 0, 0.16, 1] as const; // "annnimateInOut"

const MIN_DURATION = 2.0;
const MAX_WAIT = 8;
const GOO = 14;
const BLOB_COUNT = 5;
const REVEAL = 1.1;

// Per blob: size and resting distance as shares of the disc, and an angle nudge so the ring is not even.
const SIZE = [0.34, 0.26, 0.4, 0.22, 0.3, 0.28, 0.36, 0.24];
const DIST = [2.1, 1.7, 2.4, 1.9, 2.25, 1.8, 2.0, 2.3];
const JITTER = [0.2, -0.15, 0.1, -0.25, 0.05, 0.18, -0.1, 0.22];
const SWIRL = 1.1;
// Progress moves in four steps (25, 50, 75, 100), each due at this share of the minimum time
// and also waiting until that share of the page images has loaded.
const STEPS = 4;
const STEP_AT = [0.12, 0.4, 0.68, 0.96];
const STEP_DUR = 0.55;
const STEP_HOLD = 0.1;
const FINISH_AT = 0.985;
const FLOW_EASE = 6;
// Blobs below the disc start at this share of their distance, so none rise from the bottom of the screen.
const LOWER = 0.45;
// The Prarambh badge carries its own white padding, so it takes more of the disc than a bare mark would.
const MARK_SHARE = 0.84;
const MARK_FROM = 0.8;
const MARK_REVEAL = 0.95;
const OPEN_AT = 0;
const PHOTO_IN = 0.4;
const RING_GAP = 32;
const PAGE_ZOOM = 1.3;

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const blobRef = useRef<SVGGElement>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(true);
  const lenis = useLenis();

  // Smooth scroll stays parked until the page is revealed.
  useEffect(() => {
    if (!lenis) return;
    if (active) lenis.stop();
    else lenis.start();
  }, [lenis, active]);

  useEffect(() => {
    const el = root.current;
    const svg = svgRef.current;
    const blobGroup = blobRef.current;
    const blur = blurRef.current;
    const mark = markRef.current;
    const count = countRef.current;
    if (!el || !svg || !blobGroup || !blur || !mark || !count) return;
    const html = document.documentElement;
    const page = document.querySelector<HTMLElement>("[data-gp-page]");
    const zoom = document.querySelector<HTMLElement>("[data-gp-zoom]");

    if (html.dataset.intro === "seen") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the boot script decided before hydration
      setActive(false);
      signalIntro();
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const live = new Set<AnimationPlaybackControls>();
    const timers: number[] = [];
    const tween = (
      from: number,
      to: number,
      opts: { duration: number; ease: readonly number[] | "linear"; onUpdate: (v: number) => void; onComplete?: () => void },
    ) => {
      const c = animate(from, to, {
        duration: opts.duration,
        ease: opts.ease as never,
        onUpdate: opts.onUpdate,
        onComplete: () => {
          live.delete(c);
          opts.onComplete?.();
        },
      });
      live.add(c);
      return c;
    };

    const prog = { v: 0 };
    const flow = { v: 0, t: 0 };
    const goo = { blobs: 0 };
    let w = 1;
    let h = 1;
    let disc = 120;
    let blobs: { el: SVGCircleElement; angle: number; spin: number; size: number; dist: number }[] = [];
    let mass: SVGCircleElement | null = null;
    let digits: HTMLSpanElement[] = [];
    let countFrom = 0;
    let countTo = 0;
    let countOff = 0;
    let ringScale = 1;
    let landedAt = 0;
    let target = 0;
    let following = false;
    let running = false;
    let frame = 0;
    const startedAt = performance.now();

    const setClip = (r: number) => html.style.setProperty("--gp-r", `${r.toFixed(2)}px`);

    // Before the reveal the page is invisible: closed to nothing and transparent.
    const parkPage = () => {
      if (!page) return;
      setClip(0);
      page.style.opacity = reduced ? "1" : "0";
      if (zoom && !reduced) zoom.style.scale = String(PAGE_ZOOM);
    };

    const applyBlur = () => blur.setAttribute("stdDeviation", goo.blobs.toFixed(2));

    const make = (attrs: Record<string, number>) => {
      const c = document.createElementNS(SVG_NS, "circle");
      Object.entries(attrs).forEach(([k, v]) => c.setAttribute(k, String(v)));
      blobGroup.appendChild(c);
      return c;
    };

    // Eager images only: lazy ones wait for scroll and would hold the loader forever.
    const assetProgress = () => {
      if ((performance.now() - startedAt) / 1000 > MAX_WAIT) return 1;
      const imgs = Array.from(document.images).filter((img) => !el.contains(img) && img.loading !== "lazy");
      if (!imgs.length) return 1;
      return imgs.filter((img) => img.complete).length / imgs.length;
    };

    const measure = () => {
      w = Math.max(1, el.clientWidth);
      h = Math.max(1, el.clientHeight);
      html.style.setProperty("--gp-cy", `${h / 2}px`);
      // The globe band zooms about the centre of the screen, where the circle opens.
      if (zoom) {
        const r = zoom.getBoundingClientRect();
        zoom.style.transformOrigin = `50% ${(h / 2 - r.top).toFixed(1)}px`;
      }
      disc = Math.min(210, Math.max(120, w * 0.12));
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      el.style.setProperty("--gp-mark", `${Math.round(disc * MARK_SHARE)}px`);
    };

    const buildBlobs = () => {
      blobGroup.textContent = "";
      mass = make({ cx: w / 2, cy: h / 2, r: 0 });
      blobs = Array.from({ length: BLOB_COUNT }, (_, i) => ({
        el: make({ cx: w / 2, cy: h / 2, r: 0 }),
        angle: (i / BLOB_COUNT) * Math.PI * 2 + JITTER[i] - Math.PI / 2,
        spin: i % 2 ? -1 : 1,
        size: SIZE[i],
        dist: DIST[i],
      }));
    };

    const buildCounter = () => {
      count.textContent = "";
      digits = [["", "1"], "01234567890".split(""), "01234567890".split("")].map((cells) => {
        const col = document.createElement("span");
        col.className = "gp-digit";
        const strip = document.createElement("span");
        strip.className = "gp-strip";
        cells.forEach((c) => {
          const cell = document.createElement("span");
          cell.className = "gp-cell";
          cell.textContent = c;
          strip.appendChild(cell);
        });
        col.appendChild(strip);
        count.appendChild(col);
        return strip;
      });
    };

    // The counter travels from the left margin to flush with the right one; the hundreds column
    // is blank until 100, so it starts parked just left of the margin.
    const measureCount = () => {
      if (!digits.length) return;
      const width = count.offsetWidth;
      const margin = parseFloat(getComputedStyle(count).left) || 0;
      countFrom = -width / 3;
      countTo = w - margin * 2 - width;
      // The blob ring is pulled in where it would reach down into the counter's lane.
      const lane = margin + count.offsetHeight + RING_GAP;
      ringScale = Math.min(1, Math.max(0.4, (h / 2 - lane) / (Math.max(...DIST) * disc * LOWER + disc / 4)));
    };

    const counterEnd = () =>
      Math.max(MIN_DURATION * STEP_AT[STEPS - 1], MIN_DURATION * STEP_AT[0] + (STEPS - 1) * (STEP_DUR + STEP_HOLD)) + STEP_DUR;

    const digitsOf = (n: number) => (n >= 100 ? [1, 10, 10] : [0, Math.floor(n / 10), n % 10]);

    // Each step rolls every digit straight to its new number while the whole counter slides a quarter along.
    const paintCounter = (v: number) => {
      if (!digits.length) return;
      const n = v * 100;
      const k = Math.min(STEPS - 1, Math.floor(n / 25));
      const t = Math.min(1, Math.max(0, (n - k * 25) / 25));
      const a = digitsOf(k * 25);
      const b = digitsOf((k + 1) * 25);
      if (b[2] < a[2]) b[2] += 10;
      digits.forEach((strip, i) => {
        const pos = a[i] + (b[i] - a[i]) * t;
        strip.style.transform = `translateY(${(-pos).toFixed(3)}em) translateY(${countOff.toFixed(2)}%)`;
      });
      count.style.transform = `translateX(${(countFrom + (countTo - countFrom) * v).toFixed(2)}px)`;
    };

    const paint = () => {
      if (!mass) return;
      const v = flow.v;
      const s = reduced ? 1 : smoothstep(0, 0.8, v);
      const cx = w / 2;
      const cy = h / 2;
      const radius = disc / 2;
      mass.setAttribute("cx", cx.toFixed(2));
      mass.setAttribute("cy", cy.toFixed(2));
      mass.setAttribute("r", (radius * (reduced ? 1 : 0.45 + 0.55 * v)).toFixed(2));
      blobs.forEach((b) => {
        const a = b.angle + b.spin * v * SWIRL;
        const d = b.dist * disc * ringScale * (1 - s);
        b.el.setAttribute("cx", (cx + Math.cos(a) * d).toFixed(2));
        b.el.setAttribute("cy", (cy + Math.sin(a) * d * (Math.sin(a) > 0 ? LOWER : 1)).toFixed(2));
        b.el.setAttribute("r", (b.size * radius).toFixed(2));
      });
      goo.blobs = reduced ? 0 : GOO * smoothstep(0.25, 0.7, v);
      applyBlur();
      mark.style.opacity = String(reduced ? 1 : smoothstep(MARK_FROM, 1, v));
      paintCounter(prog.v);
      el.setAttribute("aria-valuenow", String(Math.round(prog.v * 100)));
    };

    const done = () => {
      // The clip comes off entirely (not just a huge circle), so fixed and sticky UI behave normally.
      html.dataset.intro = "seen";
      html.style.removeProperty("--gp-r");
      html.style.removeProperty("--gp-cy");
      if (page) page.style.removeProperty("opacity");
      if (zoom) {
        zoom.style.removeProperty("scale");
        zoom.style.removeProperty("transform-origin");
      }
      el.classList.add("is-done");
      el.setAttribute("aria-valuenow", "100");
      html.style.overflow = "";
      try {
        sessionStorage.setItem(introSessionKey, "1");
      } catch {
        /* private mode: it simply plays again next load */
      }
      signalIntro();
      setActive(false);
    };

    // The original exit, one continuous move with no hold: the goo settles into a clean disc, the
    // counter rolls away, the page fades in inside a circle the size of the disc, then that circle
    // grows from the centre of the screen past the corners while the globe settles and the headline rises.
    const exit = () => {
      const full = Math.hypot(w, h) / 2 + 2;
      const startR = parseFloat(mass?.getAttribute("r") ?? "") || disc / 2;
      tween(goo.blobs, 0, { duration: 0.5, ease: EASE, onUpdate: (v) => ((goo.blobs = v), applyBlur()) });
      tween(0, -110, { duration: 0.6, ease: EASE_IN_OUT, onUpdate: (v) => ((countOff = v), paintCounter(prog.v)) });
      if (page) tween(0, 1, { duration: PHOTO_IN, ease: EASE, onUpdate: (v) => (page.style.opacity = String(v)) });
      tween(Number(mark.style.opacity) || 0, 1, { duration: 0.45, ease: EASE, onUpdate: (v) => (mark.style.opacity = String(v)) });
      if (zoom) tween(PAGE_ZOOM, 1, { duration: REVEAL, ease: EASE_IN_OUT, onUpdate: (v) => (zoom.style.scale = String(v)) });
      setClip(startR);
      tween(startR, full, { duration: REVEAL, ease: EASE_IN_OUT, onUpdate: setClip, onComplete: done });
      // The headline rises once the circle is most of the way open.
      timers.push(window.setTimeout(signalIntro, (OPEN_AT + REVEAL * 0.6) * 1000));
    };

    const finish = () => {
      running = false;
      if (reduced) {
        // Reduced motion: no circle, the page is simply there and the cover fades.
        html.style.setProperty("--gp-r", "150%");
        if (page) page.style.opacity = "1";
        tween(1, 0, { duration: 0.3, ease: "linear", onUpdate: (v) => (el.style.opacity = String(v)), onComplete: done });
        return;
      }
      exit();
    };

    const tick = (now: number) => {
      if (!running) return;
      frame = requestAnimationFrame(tick);
      const dt = flow.t ? Math.min(0.05, (now - flow.t) / 1000) : 0;
      flow.t = now;
      const assets = assetProgress();
      // Timed to arrive with the counter's last step (less the smoothing lag), so the disc and 100 land together.
      const raw = Math.min(1, (now - startedAt) / 1000 / (counterEnd() - 1 / FLOW_EASE), assets);
      flow.v = reduced ? raw : flow.v + (raw - flow.v) * (1 - Math.exp(-dt * FLOW_EASE));
      const frac = (now - startedAt) / 1000 / MIN_DURATION;
      const due = STEP_AT.filter((at) => frac >= at).length;
      const want = Math.min(due, Math.floor(assets * STEPS + 1e-6)) / STEPS;
      // One step at a time, each resting on its number for STEP_HOLD before the next.
      if (want > target + 0.001 && !following && now - landedAt >= STEP_HOLD * 1000) {
        target = Math.min(want, target + 1 / STEPS);
        following = true;
        tween(prog.v, target, {
          duration: reduced ? 0 : STEP_DUR,
          ease: EASE_IN_OUT,
          onUpdate: (v) => (prog.v = v),
          onComplete: () => {
            following = false;
            landedAt = performance.now();
          },
        });
      }
      paint();
      if (target >= 1 && prog.v >= FINISH_AT && smoothstep(MARK_FROM, 1, flow.v) >= MARK_REVEAL) finish();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measure();
        measureCount();
        if (running) {
          buildBlobs();
          paint();
        }
      }, 150);
    };
    window.addEventListener("resize", onResize);

    measure();
    parkPage();
    buildBlobs();
    buildCounter();
    measureCount();
    paint();
    running = true;
    frame = requestAnimationFrame(tick);
    document.fonts?.ready.then(() => running && measureCount());

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      live.forEach((c) => c.stop());
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      html.style.overflow = "";
      // Unmounted mid-load: never leave the page clipped shut (closed is the CSS default).
      html.style.setProperty("--gp-r", "150%");
      page?.style.removeProperty("opacity");
      zoom?.style.removeProperty("scale");
    };
  }, []);

  return (
    <div
      ref={root}
      className="gp-overlay"
      role="progressbar"
      aria-label="Loading Project Prarambh"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      {/* Without JavaScript the loader would never finish, so it isn't shown and the page is opened. */}
      <noscript>
        <style>{`.gp-overlay{display:none}.gp-page{clip-path:none;animation:none}`}</style>
      </noscript>
      <div className="gp-disc">
        <svg ref={svgRef} className="gp-goo" aria-hidden="true" focusable="false">
          <defs>
            <filter id="gp-blobs" x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
              <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation="0" />
              <feColorMatrix mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
            </filter>
          </defs>
          <g ref={blobRef} className="gp-blobs" filter="url(#gp-blobs)" />
        </svg>
        <div ref={markRef} className="gp-mark" aria-hidden="true">
          <Image src={brand.prarambhLogo} alt="" fill sizes="180px" priority className="scale-[1.35] object-contain" />
        </div>
      </div>
      <p ref={countRef} className="gp-count" aria-hidden="true" />
    </div>
  );
}
