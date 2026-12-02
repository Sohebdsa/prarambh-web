"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeIndianRupee,
  Calculator,
  CalendarCheck,
  Check,
  ClipboardList,
  Compass,
  Landmark,
  Laptop,
  Lightbulb,
  LifeBuoy,
  Recycle,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import { leadTheMovement, links, schoolAdvantage } from "@/lib/content";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

const advantageIcons = [CalendarCheck, Laptop, UserCheck, BadgeIndianRupee, Compass, Award];
const toolIcons = [Calculator, Landmark, Sparkles];
const toolkitIcons = [Lightbulb, ClipboardList, Trash2, LifeBuoy];

export function SchoolAdvantage() {
  const [active, setActive] = useState(0);
  const item = schoolAdvantage.items[active];
  const ActiveIcon = advantageIcons[active];

  return (
    <section className="relative border-t border-obsidian/10 bg-paper-2/60 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <SectionTag index="05">{schoolAdvantage.tag}</SectionTag>
            <MaskedTextReveal
              className="display mt-6 text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
              lines={["The School", { text: "Advantage", className: "text-accent" }]}
            />
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink/75 lg:justify-self-end">{schoolAdvantage.body}</p>
        </div>

        {/* Interactive index: list on the left, detail panel on the right */}
        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
          <ul className="divide-y divide-obsidian/10 border-y border-obsidian/10" role="tablist" aria-label="School advantages">
            {schoolAdvantage.items.map((a, i) => {
              const Icon = advantageIcons[i];
              const on = i === active;
              return (
                <li key={a.title}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    className="group flex w-full items-center gap-5 py-5 text-left"
                  >
                    <span className="mono-tag w-8 text-ink/70">{String(i + 1).padStart(2, "0")}</span>
                    <Icon strokeWidth={1.5} className={cn("h-5 w-5 transition-colors", on ? "text-accent" : "text-ink/70")} />
                    <span
                      className={cn(
                        "display flex-1 text-2xl font-semibold transition-all duration-500 md:text-3xl",
                        on ? "translate-x-2 text-ink" : "text-ink/70 group-hover:text-ink/70",
                      )}
                    >
                      {a.title}
                    </span>
                    <motion.span animate={{ rotate: on ? 45 : 0, opacity: on ? 1 : 0.3 }} className="text-ink">
                      <ArrowUpRight strokeWidth={1.5} className="h-5 w-5" />
                    </motion.span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="relative min-h-[360px] overflow-hidden rounded-[32px] bg-obsidian p-8 text-paper md:p-12" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ type: "spring", stiffness: 200, damping: 26 }}
                className="relative"
              >
                <ActiveIcon strokeWidth={1.5} className="h-12 w-12 text-highlight" />
                <p className="display mt-10 text-4xl font-bold md:text-5xl">{item.title}</p>
                <ul className="mt-8 space-y-4">
                  {item.points.map((p, i) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0, transition: { delay: 0.1 + i * 0.07 } }}
                      className="flex items-start gap-3 text-white/75"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-highlight/15 text-highlight">
                        <Check strokeWidth={1.5} className="h-3 w-3" />
                      </span>
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Lead the Movement */}
        <div className="mt-28 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <SectionTag>{leadTheMovement.tag}</SectionTag>
            <MaskedTextReveal
              as="h3"
              className="display mt-6 text-[clamp(2rem,4.4vw,3.8rem)] text-ink"
              lines={["Lead the", { text: "Movement", className: "text-secondary" }]}
            />
          </div>
          <p className="max-w-md text-ink/75 lg:justify-self-end">{leadTheMovement.body}</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {leadTheMovement.tools.map((t, i) => {
            const Icon = toolIcons[i];
            return (
              <SpotlightCard key={t.title} tone="light" className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                    <Icon strokeWidth={1.5} className="h-6 w-6" />
                  </span>
                  <span className="mono-tag text-ink/70">0{i + 1}</span>
                </div>
                <p className="display mt-10 text-2xl font-bold">{t.title}</p>
                <p className="mt-3 text-sm text-ink/75">{t.body}</p>
                <ul className="mt-6 space-y-2 border-t border-obsidian/10 pt-5">
                  {t.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-ink/75">
                      <Check strokeWidth={1.5} className="h-4 w-4 text-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={links.register}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
                >
                  Register to Access
                  <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                </a>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Toolkit */}
        <div className="mt-4 grid gap-4 overflow-hidden rounded-[32px] bg-surface-2 p-7 text-paper md:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <Recycle strokeWidth={1.5} className="h-10 w-10 text-highlight" />
            <p className="display mt-6 text-3xl font-bold md:text-4xl">{leadTheMovement.toolkit.title}</p>
            <p className="mt-4 max-w-md text-white/75">{leadTheMovement.toolkit.body}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {leadTheMovement.toolkit.items.map((k, i) => {
              const Icon = toolkitIcons[i];
              return (
                <motion.div
                  key={k.title}
                  whileHover={{ y: -4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="rounded-3xl border border-white/20 bg-white/[0.06] p-5"
                >
                  <Icon strokeWidth={1.5} className="h-6 w-6 text-highlight" />
                  <p className="display mt-6 text-lg font-bold">{k.title}</p>
                  <p className="mono-tag mt-1 text-white/75">{k.tag}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
