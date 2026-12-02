"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play, Recycle, ShieldCheck } from "lucide-react";
import { ambassador, hero, heroGlobe, heroMetrics, links } from "@/lib/content";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MediaModal, type Media } from "@/components/ui/MediaModal";
import { EarthModel } from "@/components/ui/EarthModel";
import { useIntroReady } from "@/lib/useIntroReady";

/**
 * The globe from content.ts: the 3D Earth model by default, falling back to a still image if
 * WebGL or the model fails. Image and video assets are clipped to a circle.
 */
function Globe() {
  const [failed, setFailed] = useState(false);
  const onError = useCallback(() => setFailed(true), []);
  if (heroGlobe.kind === "model" && !failed) {
    return (
      <div className="relative aspect-square w-full">
        <EarthModel src={heroGlobe.src} onError={onError} />
      </div>
    );
  }
  const src = heroGlobe.kind === "model" ? heroGlobe.fallback : heroGlobe.src;
  const crop = heroGlobe.kind === "model" ? 1.25 : heroGlobe.crop;
  const inner =
    heroGlobe.kind === "video" ? (
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        style={{ transform: `scale(${crop})` }}
      />
    ) : (
      <Image
        src={src}
        alt={heroGlobe.alt}
        fill
        priority
        quality={90}
        sizes="(min-width: 1024px) 1400px, 170vw"
        className="object-cover"
        style={{ transform: `scale(${crop})` }}
      />
    );
  return <div className="relative aspect-square w-full overflow-hidden rounded-full">{inner}</div>;
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [media, setMedia] = useState<Media | null>(null);
  // Entrances wait for the preloader's circle to open, so they play on screen.
  const ready = useIntroReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // The planet rises and turns slightly as you scroll away from the hero.
  const globeY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const globeRotate = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <>
      <section ref={ref} id="mission" className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian pb-[calc(34svh+2rem)] text-paper md:pb-[calc(40svh+1rem)]">
        {/* Copy */}
        <motion.div
          style={{ y: copyY, opacity: copyFade }}
          className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-4 pt-28 text-center md:px-8 md:pt-32"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0, duration: 0.6 }}
            className="mono-tag inline-flex items-center gap-2.5 rounded-full border border-white/20 px-4 py-2 text-white/80"
          >
            <span className="h-2 w-2 rounded-full bg-highlight" aria-hidden />
            {hero.eyebrow}
          </motion.p>

          <MaskedTextReveal
            as="h1"
            immediate
            play={ready}
            delay={0.1}
            className="display mt-6 text-[clamp(2.6rem,5.4vw,6.2rem)]"
            lines={[
              { text: hero.headline[0] },
              { text: hero.headline[1], className: "serif-accent text-highlight text-[1.1em] leading-[0.9]" },
              { text: hero.headline[2] },
            ]}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
          >
            {hero.body}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticButton href={links.register} external variant="light" className="h-14 px-7 text-[15px]">
              {hero.primaryCta}
              <ArrowUpRight strokeWidth={1.5} className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
            </MagneticButton>
            <MagneticButton
              variant="dark"
              className="h-14 px-6 text-[15px]"
              onClick={() => setMedia({ kind: "youtube", id: ambassador.youtubeId, title: ambassador.videoTitle })}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-highlight text-obsidian">
                <Play strokeWidth={1.5} className="h-3.5 w-3.5 fill-current" />
              </span>
              Watch the film
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Planet horizon: the globe fills the width and rises from the bottom edge */}
        {/* data-gp-zoom: the preloader settles this from 1.3x as the page opens, like the photo in the original effect */}
        <div data-gp-zoom className="absolute inset-x-0 bottom-0 h-[34svh] md:h-[40svh]" aria-hidden={heroGlobe.kind === "video"}>
          <motion.div
            initial={{ y: "18%", opacity: 0 }}
            animate={ready ? { y: "0%", opacity: 1 } : undefined}
            transition={{ type: "spring", stiffness: 45, damping: 18, delay: 0.15 }}
            className="absolute left-1/2 top-0 w-[150vw] -translate-x-1/2 md:w-[100vw] lg:w-[64vw]"
          >
            <motion.div style={{ y: globeY, rotate: heroGlobe.kind === "model" ? 0 : globeRotate }}>
              <Globe />
            </motion.div>
          </motion.div>

          {/* campaign chips sit on the horizon */}
          <div className="pointer-events-none absolute inset-x-0 top-6 mx-auto hidden max-w-6xl justify-between px-8 md:flex">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-2.5 rounded-2xl bg-paper px-4 py-3 text-ink"
            >
              <Recycle strokeWidth={1.5} className="h-5 w-5 text-accent" />
              <span>
                <span className="mono-tag block text-ink/70">Waste Management</span>
                <span className="block text-sm font-semibold">Follow The Monkey</span>
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-2.5 rounded-2xl bg-paper px-4 py-3 text-ink"
            >
              <ShieldCheck strokeWidth={1.5} className="h-5 w-5 text-secondary" />
              <span>
                <span className="mono-tag block text-ink/70">Road Safety</span>
                <span className="block text-sm font-semibold">SMILES</span>
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hero metrics strip */}
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid border-b border-obsidian/15 sm:grid-cols-3">
          {heroMetrics.map((m) => (
            <div
              key={m.label}
              className="flex items-baseline justify-between gap-4 border-obsidian/15 py-6 sm:block sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0 md:py-8"
            >
              <p className="display text-4xl font-bold text-ink md:text-5xl">{m.display}</p>
              <p className="mono-tag mt-2 text-ink/70">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      <MediaModal media={media} onClose={() => setMedia(null)} />
    </>
  );
}
