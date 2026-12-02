"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import { globalCrisis, impactMetrics, indiaChallenge, marqueeWords, marqueeWordsAlt, presence } from "@/lib/content";
import { revealViewport } from "@/lib/motion";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RollingCounter } from "@/components/ui/RollingCounter";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";

function Divider() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="mx-8 h-6 w-6 shrink-0 text-highlight md:mx-12 md:h-8 md:w-8">
      <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="currentColor" />
    </svg>
  );
}

export function ImpactTelemetry() {
  return (
    <section id="impact" className="relative isolate overflow-hidden bg-obsidian py-24 text-paper md:py-32">

      {/* Dual velocity marquee */}
      <div className="-rotate-[1.5deg] space-y-3 md:space-y-5">
        <VelocityMarquee baseVelocity={-2.5}>
          {marqueeWords.map((w) => (
            <Fragment key={w}>
              <span className="display text-[clamp(2.6rem,7vw,6.5rem)] font-extrabold text-paper">{w}</span>
              <Divider />
            </Fragment>
          ))}
        </VelocityMarquee>
        <VelocityMarquee baseVelocity={2}>
          {marqueeWordsAlt.map((w) => (
            <Fragment key={w}>
              <span className="serif-accent text-[clamp(2.2rem,6vw,5.5rem)] text-highlight/55">{w}</span>
              <span aria-hidden className="mx-8 text-2xl text-white/20 md:mx-12">/</span>
            </Fragment>
          ))}
        </VelocityMarquee>
      </div>

      <div className="mx-auto mt-24 max-w-7xl px-4 md:mt-32 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionTag index="02" tone="dark">
              Our Impact
            </SectionTag>
            <MaskedTextReveal
              className="display mt-6 text-[clamp(2.4rem,5.6vw,5rem)]"
              lines={["Our", { text: "Impact", className: "text-highlight" }]}
            />
          </div>
          <p className="max-w-sm text-white/70">
            See the real stories and transformations happening in schools across India through Project Prarambh.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impactMetrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ type: "spring", stiffness: 90, damping: 18, delay: i * 0.08 }}
            >
              <SpotlightCard className="h-full p-7">
                <div className="flex items-center justify-between">
                  <span className="mono-tag text-white/65">0{i + 1}</span>
                  <Activity strokeWidth={1.5} className="h-4 w-4 text-highlight" aria-hidden />
                </div>
                <RollingCounter metric={m} className="display mt-14 block text-[clamp(2.6rem,4.4vw,4rem)] font-bold tabular-nums" />
                <p className="mono-tag mt-3 text-white/70">{m.label}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Context telemetry: why it matters */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <SpotlightCard className="p-7 md:p-9">
            <p className="mono-tag text-secondary-light">{globalCrisis.tag}</p>
            <h3 className="display mt-4 text-3xl font-bold">{globalCrisis.title}</h3>
            <p className="mt-4 max-w-md text-white/70">{globalCrisis.body}</p>
            <dl className="mt-8 grid grid-cols-3 border-t border-white/10 pt-6">
              {globalCrisis.stats.map((s) => (
                <div key={s.label}>
                  <dt className="mono-tag text-white/65">{s.label}</dt>
                  <dd className="display mt-1 text-3xl font-bold md:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>
          <SpotlightCard className="p-7 md:p-9">
            <p className="mono-tag text-highlight">{indiaChallenge.tag}</p>
            <h3 className="display mt-4 text-3xl font-bold">{indiaChallenge.title}</h3>
            <p className="mt-4 max-w-md text-white/70">{indiaChallenge.body}</p>
            <dl className="mt-8 grid grid-cols-2 border-t border-white/10 pt-6">
              {indiaChallenge.stats.map((s) => (
                <div key={s.label} className="pr-4">
                  <dt className="mono-tag text-white/65">{s.tag}</dt>
                  <dd className="display mt-1 text-3xl font-bold md:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-sm text-white/65">{s.label}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-8">
          <span className="mono-tag text-white/65">Program presence</span>
          {presence.map((city) => (
            <span key={city} className="flex items-center gap-2 text-sm text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden />
              {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
