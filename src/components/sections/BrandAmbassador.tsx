"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Play, Quote } from "lucide-react";
import { ambassador } from "@/lib/content";
import { revealViewport } from "@/lib/motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { MediaModal, type Media } from "@/components/ui/MediaModal";

export function BrandAmbassador() {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef<HTMLButtonElement>(null);
  const [media, setMedia] = useState<Media | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const frameRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-4, 0, 3]);
  const words = ambassador.quote.split(" ");

  // cursor-follow play badge
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const sx = useSpring(cx, { stiffness: 200, damping: 20 });
  const sy = useSpring(cy, { stiffness: 200, damping: 20 });

  return (
    <section ref={ref} className="relative py-28 md:py-40" aria-labelledby="ambassador-title">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTag index="01">{ambassador.videoLabel}</SectionTag>
          <p className="mono-tag text-ink/70">{ambassador.role}</p>
        </div>

        <MaskedTextReveal
          as="h2"
          className="display mt-6 max-w-4xl text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
          lines={["A Local Solution", { text: "to a Global Problem", className: "text-accent" }]}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
          <motion.div style={{ rotate: frameRotate }} className="relative">
            <button
              ref={frame}
              type="button"
              onClick={() => setMedia({ kind: "youtube", id: ambassador.youtubeId, title: ambassador.videoTitle })}
              onPointerMove={(e) => {
                const r = frame.current?.getBoundingClientRect();
                if (!r) return;
                cx.set(e.clientX - r.left - r.width / 2);
                cy.set(e.clientY - r.top - r.height / 2);
              }}
              onPointerLeave={() => {
                cx.set(0);
                cy.set(0);
              }}
              className="group relative block aspect-[1471/799] w-full overflow-hidden rounded-[32px] bg-obsidian ring-1 ring-obsidian/10 md:cursor-none"
              aria-label={`Play: ${ambassador.videoTitle}`}
            >
              <motion.div style={{ y: imgY }} className="absolute -inset-y-[14%] inset-x-0">
                <Image
                  src={ambassador.portrait}
                  alt={`${ambassador.name}, ${ambassador.role} of Project Prarambh`}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  quality={90}
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-spring)] group-hover:scale-[1.04]"
                />
              </motion.div>
                            <motion.span
                style={{ x: sx, y: sy }}
                className="absolute left-1/2 top-1/2 -ml-12 -mt-12 flex h-24 w-24 items-center justify-center rounded-full bg-highlight text-obsidian shadow-2xl transition-transform duration-300 group-hover:scale-110"
              >
                <Play strokeWidth={1.5} className="ml-1 h-7 w-7 fill-current" />
              </motion.span>
              <span className="absolute bottom-4 left-4 rounded-2xl bg-obsidian px-4 py-3 text-left md:bottom-5 md:left-5">
                <span className="mono-tag block text-white/75">{ambassador.videoLabel}</span>
                <span className="display mt-1 block text-xl font-semibold text-white md:text-2xl">{ambassador.videoTitle}</span>
              </span>
            </button>
            <div aria-hidden className="absolute -bottom-3 -right-3 -z-10 md:-bottom-6 md:-right-6 h-full w-full rounded-[32px] border border-obsidian/10" />
          </motion.div>

          <figure>
            <Quote strokeWidth={1.5} className="h-10 w-10 text-secondary" aria-hidden />
            <blockquote className="serif-accent mt-6 text-[clamp(1.7rem,2.9vw,2.6rem)] leading-[1.15] text-ink">
              {words.map((w, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0.12, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={revealViewport}
                  transition={{ delay: i * 0.035, duration: 0.5 }}
                >
                  {w}&nbsp;
                </motion.span>
              ))}
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4 border-t border-obsidian/10 pt-6">
              <span className="h-12 w-1 rounded-full bg-accent" aria-hidden />
              <div>
                <p id="ambassador-title" className="display text-2xl font-bold text-ink">
                  {ambassador.name}
                </p>
                <p className="mono-tag mt-1 text-accent">{ambassador.role}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
      <MediaModal media={media} onClose={() => setMedia(null)} />
    </section>
  );
}
