"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpenCheck, Globe2, Scale } from "lucide-react";
import { alignment, foundation, partnerGroups } from "@/lib/content";
import { revealViewport } from "@/lib/motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { cn } from "@/lib/utils";

function LogoTrack({ logos, label, reverse, duration }: { logos: readonly string[]; label: string; reverse?: boolean; duration: number }) {
  // Duplicate enough times for a seamless loop on wide screens.
  const loop = [...logos, ...logos, ...logos];
  return (
    <div className="group/track relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={cn(
            "flex shrink-0 items-center gap-4 pr-4 group-hover/track:[animation-play-state:paused]",
            reverse ? "animate-[marquee-rev_var(--d)_linear_infinite]" : "animate-[marquee_var(--d)_linear_infinite]",
          )}
          style={{ ["--d" as string]: `${duration}s` }}
        >
          {loop.map((src, i) => (
            <motion.div
              key={`${copy}-${i}`}
              whileHover={{ y: -8, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="relative flex h-28 w-48 shrink-0 items-center justify-center rounded-3xl border border-obsidian/10 bg-white p-5 transition-colors hover:border-obsidian/40 md:h-32 md:w-56"
            >
              <div className="relative h-full w-full grayscale transition duration-500 hover:grayscale-0 [&:hover]:opacity-100 opacity-70">
                <Image src={src} alt={copy === 0 && i < logos.length ? `${label} logo ${i + 1}` : ""} fill sizes="224px" className="object-contain" />
              </div>
            </motion.div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function PartnersSection() {
  return (
    <section id="partners" className="relative overflow-hidden border-t border-obsidian/10 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <SectionTag index="08">Alignment & Recognition</SectionTag>
            <MaskedTextReveal
              className="display mt-6 text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
              lines={["SDG & NEP", { text: "Aligned", className: "text-accent" }]}
            />
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink/75 lg:justify-self-end">
            SDG 4, 11, 12, 13 coverage. NEP 4.24, 4.27, 4.28 aligned. Ethical and constitutional values.
          </p>
        </div>

        {/* Recognition highlight */}
        <div className="mt-14 grid gap-3 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:col-span-8">
            {alignment.sdg.map((s, i) => (
              <motion.div
                key={s.code}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ type: "spring", stiffness: 120, damping: 18, delay: i * 0.07 }}
                whileHover={{ y: -6 }}
                className="flex aspect-[4/5] flex-col justify-between rounded-[28px] border border-obsidian/10 bg-white/70 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="mono-tag text-ink/70">SDG</span>
                  <Globe2 strokeWidth={1.5} className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="display text-6xl font-extrabold text-ink">{s.code}</p>
                  <p className="mt-2 text-sm leading-snug text-ink/75">{s.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <div className="flex flex-1 flex-col justify-between rounded-[28px] bg-obsidian p-6 text-paper">
              <div className="flex items-center justify-between">
                <span className="mono-tag text-highlight">NEP 2020</span>
                <BookOpenCheck strokeWidth={1.5} className="h-5 w-5 text-highlight" />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {alignment.nep.map((n) => (
                  <span key={n} className="display rounded-full border border-white/15 px-4 py-2 text-2xl font-bold">
                    {n}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-between rounded-[28px] bg-secondary p-6 text-paper">
              <div className="flex items-center justify-between">
                <span className="mono-tag text-white/75">{foundation.name}</span>
                <Scale strokeWidth={1.5} className="h-5 w-5" />
              </div>
              <div className="mt-6">
                <p className="display text-4xl font-extrabold">{foundation.milestone}</p>
                <p className="mono-tag mt-2 text-white/75">
                  {foundation.since} · {foundation.descriptor}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Partner wall */}
      <div className="mx-auto mt-28 max-w-7xl px-4 md:px-8">
        <SectionTag>Partners of {foundation.name}</SectionTag>
        <p className="mt-4 max-w-xl text-ink/75">The government partners, collaborators and CSR partners listed by {foundation.name}.</p>
      </div>
      <div className="mt-12 space-y-10">
        {partnerGroups.map((g, gi) => (
          <div key={g.title}>
            <div className="mx-auto mb-4 flex max-w-7xl items-center gap-4 px-4 md:px-8">
              <span className="mono-tag text-ink/70">{g.title}</span>
              <span className="h-px flex-1 bg-obsidian/10" />
              <span className="mono-tag text-ink/70">{String(g.logos.length).padStart(2, "0")}</span>
            </div>
            <LogoTrack logos={g.logos} label={g.title} reverse={gi % 2 === 1} duration={30 + g.logos.length * 4} />
          </div>
        ))}
      </div>
    </section>
  );
}
