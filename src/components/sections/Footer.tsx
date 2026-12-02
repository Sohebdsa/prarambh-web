"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { brand, foundation, globeCredit, links, navItems } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useScrollTo } from "@/components/providers/SmoothScroll";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);
  const wordSkew = useTransform(scrollYProgress, [0, 1], [-6, 0]);

  return (
    <footer ref={ref} className="relative overflow-hidden bg-paper pt-24 text-ink">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 border-b border-obsidian/10 pb-16 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-16 w-16 overflow-hidden rounded-full bg-white ring-1 ring-obsidian/10">
                <Image src={brand.prarambhLogo} alt="Project Prarambh logo" fill sizes="64px" className="scale-[1.35] object-contain" />
              </span>
              <span className="relative h-16 w-16 overflow-hidden rounded-full bg-white ring-1 ring-obsidian/10">
                <Image src={brand.foundationLogo} alt="RNisarg Foundation logo" fill sizes="64px" className="scale-110 object-contain" />
              </span>
            </div>
            <p className="serif-accent mt-6 max-w-xs text-2xl text-ink/80">{brand.prarambhTagline}</p>
            <p className="mono-tag mt-3 text-ink/70">
              A programme of {foundation.name} · {brand.foundationMotto}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="mono-tag text-ink/70">Navigate</p>
            <ul className="mt-5 space-y-2.5">
              {navItems.map((n) => (
                <li key={n.id}>
                  <button type="button" onClick={() => scrollTo(`#${n.id}`)} className="text-ink/75 transition hover:text-accent">
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mono-tag text-ink/70">Connect</p>
            <ul className="mt-5 space-y-2.5">
              {foundation.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-ink/75 transition hover:text-accent">
                    {s.label}
                    <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </a>
                </li>
              ))}
              <li>
                <a href={links.foundation} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 text-ink/75 transition hover:text-accent">
                  rnisargfoundation.com
                  <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </a>
              </li>
            </ul>
          </div>

          <div className="flex md:justify-end">
            <MagneticButton
              onClick={() => scrollTo(0)}
              strength={0.5}
              className="h-28 w-28 flex-col gap-1 rounded-full px-0 text-[11px]"
              ariaLabel="Back to top"
            >
              <span className="flex flex-col items-center gap-1">
                <ArrowUp strokeWidth={1.5} className="h-6 w-6 transition-transform duration-500 group-hover:-translate-y-1" />
                <span className="mono-tag">Back to top</span>
              </span>
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-ink/70">
          <p>
            © 2026 {foundation.name}. All rights reserved. · {foundation.milestone}.
          </p>
          <p className="mono-tag">{foundation.programmes.join(" / ")}</p>
        </div>
        <p className="pb-6 text-xs text-ink/70">
          Globe: &ldquo;
          <a href={globeCredit.titleHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-accent">
            {globeCredit.title}
          </a>
          &rdquo; by{" "}
          <a href={globeCredit.authorHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-accent">
            {globeCredit.author}
          </a>
          , licensed under{" "}
          <a href={globeCredit.licenseHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-accent">
            {globeCredit.license}
          </a>
          . Textures resized and geometry compressed for the web.
        </p>
      </div>

      <motion.div style={{ y: wordY, skewY: wordSkew }} aria-hidden className="pointer-events-none select-none">
        <p className="display -mb-[0.18em] text-center text-[20vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-obsidian">
          prarambh
        </p>
      </motion.div>
    </footer>
  );
}
