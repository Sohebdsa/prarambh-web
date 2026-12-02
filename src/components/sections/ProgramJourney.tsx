"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Building2, Globe2, MapPin, School, Sprout, Users } from "lucide-react";
import { brand, globalCrisis, indiaChallenge, localSolution, testimonials } from "@/lib/content";
import { SectionTag } from "@/components/ui/SectionTag";
import { cn } from "@/lib/utils";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Panel = {
  key: string;
  stage: string;
  tone: "dark" | "light" | "lime" | "emerald";
  render: () => React.ReactNode;
};

function AutoVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={`${src}#t=3`} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />;
}

const panels: Panel[] = [
  {
    key: "global",
    stage: globalCrisis.tag,
    tone: "light",
    render: () => (
      <div className="grid h-full gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
        <div>
          <Globe2 strokeWidth={1.5} className="h-9 w-9 text-secondary" />
          <p className="display mt-6 text-[clamp(2rem,4.4vw,4rem)] font-bold md:mt-8">{globalCrisis.title}</p>
          <p className="mt-4 max-w-md text-[15px] text-ink/75 md:mt-5 md:text-base">{globalCrisis.body}</p>
          <div className="mt-6 flex gap-6 md:mt-8 md:gap-8">
            {globalCrisis.stats.map((s) => (
              <div key={s.label}>
                <p className="display text-3xl font-bold">{s.value}</p>
                <p className="mono-tag mt-1 text-ink/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto hidden aspect-square w-full max-w-[340px] overflow-hidden rounded-full md:block">
          <motion.div className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }}>
            <Image src={brand.earth} alt="Illustrated globe from Project Prarambh" fill sizes="340px" className="scale-[1.25] object-cover" />
          </motion.div>
        </div>
      </div>
    ),
  },
  {
    key: "india",
    stage: indiaChallenge.tag,
    tone: "dark",
    render: () => (
      <div className="flex h-full flex-col">
        <MapPin strokeWidth={1.5} className="h-9 w-9 text-highlight" />
        <p className="display mt-6 text-[clamp(2rem,4.4vw,4rem)] font-bold md:mt-8">{indiaChallenge.title}</p>
        <p className="mt-4 max-w-lg text-[15px] text-white/75 md:mt-5 md:text-base">{indiaChallenge.body}</p>
        <div className="mt-auto grid grid-cols-2 gap-3 pt-6 md:pt-8">
          {indiaChallenge.stats.map((s) => (
            <div key={s.label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 md:p-5">
              <p className="mono-tag text-secondary-light">{s.tag}</p>
              <p className="display mt-2 text-[clamp(1.8rem,4vw,3.6rem)] font-extrabold md:mt-3">{s.value}</p>
              <p className="mt-1 text-sm text-white/65">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    key: "need",
    stage: "Local Solutions",
    tone: "lime",
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <Sprout strokeWidth={1.5} className="h-9 w-9" />
        <div>
          <p className="display text-[clamp(2.4rem,5vw,4.6rem)] font-extrabold leading-[0.94]">{indiaChallenge.need}</p>
          <p className="serif-accent mt-6 max-w-lg text-2xl md:text-3xl">{indiaChallenge.needBody}</p>
        </div>
      </div>
    ),
  },
  {
    key: "believe",
    stage: localSolution.tag,
    tone: "light",
    render: () => (
      <div className="flex h-full flex-col justify-between">
        <p className="display text-[clamp(2.4rem,5vw,4.6rem)] font-extrabold">
          {localSolution.title[0]}
          <br />
          {localSolution.title[1]}
          <br />
          <span className="text-accent">{localSolution.title[2]}</span>
        </p>
        <p className="max-w-md text-lg text-ink/75">{localSolution.body}</p>
      </div>
    ),
  },
  ...localSolution.steps.map((step, i) => {
    const icons = [School, Users, Building2];
    const Icon = icons[i];
    return {
      key: step.title,
      stage: `Step ${String(i + 1).padStart(2, "0")}`,
      tone: (i === 1 ? "emerald" : "dark") as Panel["tone"],
      render: () => (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between">
            <Icon strokeWidth={1.5} className="h-9 w-9 text-highlight" />
            <span className="display text-[clamp(5rem,10vw,9rem)] font-extrabold leading-none text-white/10">{String(i + 1).padStart(2, "0")}</span>
          </div>
          <p className="display mt-auto text-[clamp(2.2rem,4.4vw,4rem)] font-bold">{step.title}</p>
          <p className="mt-4 max-w-md text-lg text-white/65">{step.body}</p>
        </div>
      ),
    };
  }),
  {
    key: "future",
    stage: "Outcome",
    tone: "dark",
    render: () => (
      <div className="flex h-full flex-col justify-end">
        <AutoVideo src={testimonials.items[1].src} />
        <div className="absolute inset-0 bg-obsidian/65" />
        <div className="relative">
          <p className="mono-tag text-highlight">{testimonials.items[1].title}</p>
          {localSolution.outcomes.map((o) => (
            <p key={o} className="display mt-3 text-[clamp(2rem,4vw,3.6rem)] font-extrabold">
              {o}
            </p>
          ))}
        </div>
      </div>
    ),
  },
];

const toneClass: Record<Panel["tone"], string> = {
  dark: "bg-obsidian text-paper",
  light: "bg-white/70 text-ink border border-obsidian/10",
  lime: "bg-highlight text-obsidian",
  emerald: "bg-surface-2 text-paper",
};

function PanelCard({ panel, index, progress, total }: { panel: Panel; index: number; progress: MotionValue<number>; total: number }) {
  const center = index / (total - 1);
  const span = 1 / (total - 1);
  const scale = useTransform(progress, [center - span, center, center + span], [0.9, 1, 0.94]);
  const rotate = useTransform(progress, [center - span, center, center + span], [3, 0, -2]);
  return (
    <motion.article
      style={{ scale, rotate }}
      className={cn("relative h-[64svh] w-[86vw] shrink-0 overflow-hidden rounded-[32px] p-6 md:h-[64vh] md:w-[62vw] md:p-10 lg:w-[52vw]", toneClass[panel.tone])}
    >
      <div className="absolute right-6 top-6 z-10 md:right-10 md:top-10">
        <span className={cn("mono-tag", panel.tone === "light" ? "text-ink/70" : panel.tone === "lime" ? "text-obsidian/75" : "text-white/65")}>
          {panel.stage}
        </span>
      </div>
      <div className="h-full pt-8">{panel.render()}</div>
    </motion.article>
  );
}

export function ProgramJourney() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useIsoLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" ref={section} className="relative" style={{ height: distance ? `calc(100svh + ${Math.round(distance * 1.1)}px)` : `${panels.length * 70 + 60}vh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-16 md:pt-20">
        <div className="mx-auto mb-6 flex w-full max-w-7xl items-end justify-between gap-6 px-4 md:px-8">
          <div>
            <SectionTag index="06">Program Journey</SectionTag>
            <p className="display mt-4 text-[clamp(1.8rem,3.6vw,3.2rem)] text-ink">
              From a global problem <span className="text-accent">to a local solution</span>
            </p>
          </div>
          <div className="hidden w-56 md:block">
            <div className="h-px w-full bg-obsidian/10">
              <motion.div className="h-px bg-surface-2" style={{ width: bar }} />
            </div>
            <p className="mono-tag mt-2 text-ink/70">Scroll to travel</p>
          </div>
        </div>
        <motion.div ref={track} style={{ x }} className="flex gap-5 pl-4 will-change-transform md:pl-8">
          {panels.map((p, i) => (
            <PanelCard key={p.key} panel={p} index={i} progress={smooth} total={panels.length} />
          ))}
          {/* end spacer: counted in scrollWidth, unlike padding-right on an overflowing flex row */}
          <div aria-hidden className="w-[4vw] shrink-0" />
        </motion.div>
      </div>
    </section>
  );
}
