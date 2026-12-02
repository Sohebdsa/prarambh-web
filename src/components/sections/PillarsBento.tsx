"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, Brain, Clock, HandHeart, Hand, Handshake, Play, Recycle, ShieldCheck, Star, Trophy, X } from "lucide-react";
import { campaigns, links, principle, type Campaign } from "@/lib/content";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { MediaModal, type Media } from "@/components/ui/MediaModal";
import { useLenis } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";

const pillarIcons = { head: Brain, heart: HandHeart, hands: Hand } as const;

function PillarAccordion() {
  const [active, setActive] = useState<string>("head");
  return (
    <div className="flex flex-col gap-3 md:h-[440px] md:flex-row">
      {principle.pillars.map((p) => {
        const Icon = pillarIcons[p.key as keyof typeof pillarIcons];
        const isActive = active === p.key;
        return (
          <motion.button
            type="button"
            key={p.key}
            layout
            onClick={() => setActive(p.key)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(p.key)}
            transition={{ type: "spring", stiffness: 170, damping: 24 }}
            className={cn(
              "relative overflow-hidden rounded-[28px] border border-obsidian/10 p-6 text-left md:p-8",
              isActive ? "bg-obsidian text-paper md:flex-[2.6]" : "bg-white/60 text-ink md:flex-1",
            )}
            aria-expanded={isActive}
          >
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl", isActive ? "bg-white/10" : "bg-obsidian/5")}>
                  <Icon strokeWidth={1.5} className="h-6 w-6" />
                </span>
                <span className={cn("mono-tag", isActive ? "text-highlight" : "text-ink/70")}>{p.label}</span>
              </div>
              <motion.p layout="position" className="display mt-8 text-[clamp(2.2rem,3.6vw,3.4rem)] font-bold md:mt-auto">
                {p.title}
              </motion.p>
              <AnimatePresence mode="popLayout" initial={false}>
                {isActive && (
                  <motion.div
                    key="body"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.12 } }}
                    exit={{ opacity: 0, y: 8 }}
                  >
                    <p className="mt-4 max-w-md text-white/65">{p.body}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="mono-tag rounded-full border border-white/15 px-3 py-1.5 text-white/80">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

function CycleTile() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % principle.cycle.length), 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-obsidian/10 bg-highlight p-7 text-obsidian">
      <p className="mono-tag text-obsidian/75">Head-Heart-Hands Model</p>
      <div className="relative mt-6 h-[1.1em] overflow-hidden text-[clamp(3rem,5vw,4.5rem)]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={step}
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="display absolute inset-0 font-extrabold"
          >
            {principle.cycle[step]}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex gap-1.5">
        {principle.cycle.map((c, i) => (
          <div key={c} className="flex-1">
            <div className="h-1 overflow-hidden rounded-full bg-obsidian/15">
              <motion.div className="h-full bg-obsidian" animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5 }} />
            </div>
            <p className="mono-tag mt-2 text-obsidian/75">{c}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExplainerTile({ onPlay }: { onPlay: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  return (
    <button
      type="button"
      onClick={onPlay}
      onPointerEnter={() => video.current?.play().catch(() => undefined)}
      onPointerLeave={() => video.current?.pause()}
      className="group relative h-full min-h-[280px] w-full overflow-hidden rounded-[28px] bg-obsidian text-left text-paper"
      aria-label={`Play: ${principle.explainer.title}`}
    >
      <video
        ref={video}
        src={`${principle.explainer.src}#t=6`}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
      />
      <div className="absolute inset-0 bg-obsidian/60" />
      <div className="relative flex h-full flex-col justify-between p-7">
        <div className="flex items-center justify-between">
          <span className="mono-tag text-highlight">{principle.explainer.label}</span>
          <span className="mono-tag flex items-center gap-1.5 text-white/75">
            <Clock strokeWidth={1.5} className="h-3.5 w-3.5" />
            {principle.explainer.duration}
          </span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="display text-2xl font-bold md:text-3xl">{principle.explainer.title}</p>
            <p className="mt-2 text-sm text-white/75">{principle.explainer.body}</p>
          </div>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-paper text-obsidian transition-transform duration-500 group-hover:scale-110 group-hover:bg-highlight">
            <Play strokeWidth={1.5} className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>
      </div>
    </button>
  );
}

const campaignStyle = {
  ftm: { Icon: Recycle, accent: "text-accent-bright", chip: "bg-surface-2", },
  smiles: { Icon: ShieldCheck, accent: "text-secondary-light", chip: "bg-secondary", },
} as const;

const factIcons = { handshake: Handshake, star: Star, trophy: Trophy } as const;

function FactIcon({ name }: { name?: keyof typeof factIcons }) {
  const Icon = name ? factIcons[name] : Star;
  return <Icon strokeWidth={1.5} className="h-6 w-6 md:h-7 md:w-7" aria-hidden />;
}

function CampaignCard({ c, onOpen }: { c: Campaign; onOpen: () => void }) {
  const s = campaignStyle[c.id as keyof typeof campaignStyle];
  return (
    <motion.button
      type="button"
      layoutId={`campaign-${c.id}`}
      onClick={onOpen}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="group relative flex min-h-[460px] flex-col overflow-hidden rounded-[32px] bg-obsidian p-7 text-left text-paper md:p-10"
      aria-label={`${c.name}: see curriculum`}
    >
      <motion.div layoutId={`campaign-head-${c.id}`} className="relative flex items-center justify-between">
        <span className={cn("mono-tag rounded-full px-3 py-1.5 text-white", s.chip)}>{c.theme}</span>
        <s.Icon strokeWidth={1.5} className={cn("h-7 w-7", s.accent)} />
      </motion.div>
      <motion.p layoutId={`campaign-name-${c.id}`} className="display relative mt-auto pt-16 text-[clamp(2.8rem,5vw,4.6rem)] font-extrabold">
        {c.name}
      </motion.p>
      <p className="mono-tag relative mt-2 text-white/65">{c.code}</p>
      <p className="relative mt-5 max-w-md text-white/65">{c.mission}</p>
      <div className="relative mt-8 grid grid-cols-3 border-t border-white/10 pt-5">
        {c.facts.map((f) => (
          <div key={f.label}>
            {f.value ? (
              <p className="display text-xl font-bold md:text-2xl">{f.value}</p>
            ) : (
              <FactIcon name={f.icon} />
            )}
            <p className="mono-tag mt-1 text-white/65">{f.label}</p>
          </div>
        ))}
      </div>
      <span className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-highlight">
        See the curriculum
        <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 transition-transform group-hover:rotate-45" />
      </span>
    </motion.button>
  );
}

function CampaignDetail({ c, onClose }: { c: Campaign; onClose: () => void }) {
  const s = campaignStyle[c.id as keyof typeof campaignStyle];
  const lenis = useLenis();
  useEffect(() => {
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [lenis, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-paper/95 px-[max(0.75rem,env(safe-area-inset-left,0px))] pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-[calc(0.75rem+env(safe-area-inset-top,0px))] md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        layoutId={`campaign-${c.id}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${c.name} curriculum`}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-full w-full max-w-4xl overflow-y-auto overscroll-contain rounded-[32px] md:max-h-[92dvh] bg-obsidian p-7 text-paper md:p-12"
        data-lenis-prevent
      >
        <motion.div layoutId={`campaign-head-${c.id}`} className="flex items-center justify-between pr-16">
          <span className={cn("mono-tag rounded-full px-3 py-1.5 text-white", s.chip)}>{c.theme}</span>
          <s.Icon strokeWidth={1.5} className={cn("h-7 w-7", s.accent)} />
        </motion.div>
        <motion.p layoutId={`campaign-name-${c.id}`} className="display mt-10 text-[clamp(2.6rem,6vw,5rem)] font-extrabold">
          {c.name}
        </motion.p>
        <p className="mono-tag mt-2 text-white/65">{c.code} / Curriculum</p>
        <ol className="mt-10 grid gap-3 md:grid-cols-2">
          {c.curriculum.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.07, type: "spring", stiffness: 160, damping: 20 } }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
            >
              <span className={cn("display text-5xl font-extrabold", s.accent)}>{String(i + 1).padStart(2, "0")}</span>
              <p className="display mt-6 text-xl font-bold">{step.title}</p>
              <p className="mt-2 text-sm text-white/70">{step.body}</p>
            </motion.li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="max-w-md text-sm text-white/70">{c.mission}</p>
          <a
            href={links.register}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-highlight px-6 text-sm font-semibold text-obsidian transition hover:bg-paper"
          >
            Register your school
            <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
          </a>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close curriculum"
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:rotate-90 hover:bg-white/15"
        >
          <X strokeWidth={1.5} className="h-5 w-5" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export function PillarsBento() {
  const [media, setMedia] = useState<Media | null>(null);
  const [openCampaign, setOpenCampaign] = useState<string | null>(null);
  const selected = campaigns.find((c) => c.id === openCampaign) ?? null;

  return (
    <>
      <section id="approach" className="relative py-28 md:py-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <SectionTag index="03">{principle.tag}</SectionTag>
              <MaskedTextReveal
                className="display mt-6 text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
                lines={["Beyond Skills —", { text: "Building Habits for Life", className: "text-accent" }]}
              />
            </div>
            <p className="max-w-md text-lg leading-relaxed text-ink/75 lg:justify-self-end">{principle.body}</p>
          </div>

          <div className="mt-14 grid gap-3 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <PillarAccordion />
            </div>
            <div className="lg:col-span-4">
              <CycleTile />
            </div>
            <div className="lg:col-span-8">
              <ExplainerTile onPlay={() => setMedia({ kind: "video", src: principle.explainer.src, title: principle.explainer.title })} />
            </div>
          </div>
        </div>
      </section>

      <section id="campaigns" className="relative pb-28 md:pb-40">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionTag index="04">Our Campaigns</SectionTag>
              <MaskedTextReveal
                className="display mt-6 text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
                lines={["Two Transformative", { text: "Programs", className: "text-accent" }]}
              />
            </div>
            <p className="max-w-xs text-ink/75">Select a campaign to see the curriculum and support structure.</p>
          </div>

          <LayoutGroup>
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {campaigns.map((c) => (
                <CampaignCard key={c.id} c={c} onOpen={() => setOpenCampaign(c.id)} />
              ))}
            </div>
            <AnimatePresence>{selected && <CampaignDetail key={selected.id} c={selected} onClose={() => setOpenCampaign(null)} />}</AnimatePresence>
          </LayoutGroup>
        </div>
      </section>

      <MediaModal media={media} onClose={() => setMedia(null)} />
    </>
  );
}
