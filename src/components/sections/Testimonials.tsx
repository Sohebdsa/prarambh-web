"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { testimonials } from "@/lib/content";
import { revealViewport } from "@/lib/motion";
import { SectionTag } from "@/components/ui/SectionTag";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { MediaModal, type Media } from "@/components/ui/MediaModal";
import { cn } from "@/lib/utils";

const accents = ["bg-surface-2", "bg-highlight text-obsidian", "bg-secondary"];

function StoryCard({ item, index, onPlay }: { item: (typeof testimonials.items)[number]; index: number; onPlay: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  return (
    <motion.button
      type="button"
      onClick={onPlay}
      onPointerEnter={() => video.current?.play().catch(() => undefined)}
      onPointerLeave={() => {
        const v = video.current;
        if (v) v.pause();
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ type: "spring", stiffness: 90, damping: 18, delay: index * 0.1 }}
      className={cn("group relative flex flex-col text-left", index === 1 && "md:mt-16")}
      aria-label={`Watch full video: ${item.title}, ${item.subtitle}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-obsidian">
        <video
          ref={video}
          src={`${item.src}#t=4`}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-[1.2s] ease-[var(--ease-spring)] group-hover:scale-105 group-hover:opacity-100"
        />
                <span className={cn("mono-tag absolute left-5 top-5 rounded-full px-3 py-1.5 text-white", accents[index])}>{item.tag}</span>
        <span className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-paper text-obsidian transition-all duration-500 group-hover:scale-110 group-hover:bg-highlight">
          <Play strokeWidth={1.5} className="ml-0.5 h-5 w-5 fill-current" />
        </span>
        <span className="absolute bottom-6 left-5 max-w-[60%]">
          <span className="mono-tag block rounded-full bg-obsidian px-3 py-1.5 text-white">{item.subtitle}</span>
        </span>
      </div>
      <p className="display mt-6 text-2xl font-bold text-ink md:text-3xl">{item.title}</p>
      <p className="mt-3 text-ink/75">{item.body}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Watch Full Video
        <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 transition-transform group-hover:rotate-45" />
      </span>
    </motion.button>
  );
}

export function Testimonials() {
  const [media, setMedia] = useState<Media | null>(null);
  return (
    <section id="stories" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <SectionTag index="07">{testimonials.tag}</SectionTag>
            <MaskedTextReveal
              className="display mt-6 text-[clamp(2.4rem,5.6vw,5rem)] text-ink"
              lines={["Our Changemakers'", { text: "Testimonials", className: "text-accent" }]}
            />
          </div>
          <p className="max-w-md text-lg leading-relaxed text-ink/75 lg:justify-self-end">{testimonials.body}</p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {testimonials.items.map((item, i) => (
            <StoryCard
              key={item.title}
              item={item}
              index={i}
              onPlay={() => setMedia({ kind: "video", src: item.src, title: `${item.title}, ${item.subtitle}` })}
            />
          ))}
        </div>
      </div>
      <MediaModal media={media} onClose={() => setMedia(null)} />
    </section>
  );
}
