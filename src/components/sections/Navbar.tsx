"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { brand, links, navItems } from "@/lib/content";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";
import { useIntroReady } from "@/lib/useIntroReady";

export function Navbar() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string>("mission");
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const ready = useIntroReady();
  const scrollTo = useScrollTo();

  useMotionValueEvent(scrollY, "change", (v) => setCompact(v > 80));

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollTo(`#${id}`);
  };

  const pill = hovered ?? active;

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : undefined}
      transition={{ type: "spring", stiffness: 120, damping: 20, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center pl-[max(0.75rem,env(safe-area-inset-left,0px))] pr-[max(0.75rem,env(safe-area-inset-right,0px))] pt-[calc(0.75rem+env(safe-area-inset-top,0px))] md:pt-[calc(1rem+env(safe-area-inset-top,0px))]"
    >
      <motion.nav
        layout
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
        className={cn(
          "flex w-full items-center justify-between gap-4 rounded-full border border-obsidian/15 bg-paper",
          compact ? "max-w-5xl py-1.5 pl-2 pr-1.5 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.35)]" : "max-w-7xl py-2.5 pl-3 pr-2.5",
        )}
        aria-label="Primary"
      >
        <button type="button" onClick={() => go("mission")} className="flex shrink-0 items-center gap-2" aria-label="Project Prarambh, back to top">
          <span className={cn("relative overflow-hidden rounded-full bg-white ring-1 ring-obsidian/10 transition-all duration-500", compact ? "h-9 w-9" : "h-11 w-11")}>
            <Image src={brand.prarambhLogo} alt="Project Prarambh logo" fill sizes="44px" className="scale-[1.35] object-contain" priority />
          </span>
          <span aria-hidden className="h-6 w-px bg-obsidian/10" />
          <span className={cn("relative overflow-hidden rounded-full bg-white ring-1 ring-obsidian/10 transition-all duration-500", compact ? "h-9 w-9" : "h-11 w-11")}>
            <Image src={brand.foundationLogo} alt="RNisarg Foundation logo" fill sizes="44px" className="scale-110 object-contain" priority />
          </span>
        </button>

        <ul className="hidden items-center lg:flex" onPointerLeave={() => setHovered(null)}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                onPointerEnter={() => setHovered(item.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors",
                  pill === item.id ? "text-paper" : "text-ink/70 hover:text-ink",
                )}
                aria-current={active === item.id ? "true" : undefined}
              >
                {pill === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-obsidian"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a href={links.login} target="_blank" rel="noopener noreferrer" className="hidden rounded-full px-4 py-2 text-[13px] font-medium text-ink/70 transition hover:text-ink sm:block">
            Log In
          </a>
          <MagneticButton href={links.register} external className="hidden h-10 px-5 text-[13px] sm:inline-flex">
            Register School
            <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </MagneticButton>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-obsidian text-paper transition-transform duration-100 active:scale-90 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X strokeWidth={1.5} className="h-5 w-5" /> : <Menu strokeWidth={1.5} className="h-5 w-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="absolute inset-x-3 top-[calc(4.75rem+env(safe-area-inset-top,0px))] max-h-[calc(100dvh-5.5rem-env(safe-area-inset-top,0px)-env(safe-area-inset-bottom,0px))] overflow-y-auto overscroll-contain rounded-[28px] border border-white/10 bg-obsidian p-3 text-paper shadow-2xl lg:hidden"
            data-lenis-prevent
          >
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0, transition: { delay: 0.04 * i } }}
                className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-colors duration-100 hover:bg-white/5 active:bg-white/10"
              >
                <span className="display text-2xl font-semibold">{item.label}</span>
                <span className="mono-tag text-white/65">0{i + 1}</span>
              </motion.button>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={links.login} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 py-3 text-center text-sm font-semibold transition duration-100 active:scale-[0.97] active:bg-white/10">
                Log In
              </a>
              <a href={links.register} target="_blank" rel="noopener noreferrer" className="rounded-full bg-highlight py-3 text-center text-sm font-semibold text-obsidian transition duration-100 active:scale-[0.97]">
                Register School
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
