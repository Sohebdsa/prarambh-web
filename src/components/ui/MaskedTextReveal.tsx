"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { revealViewport } from "@/lib/motion";

type Line = { text: string; className?: string };

type Props = {
  lines: (string | Line)[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount (hero) rather than when scrolled into view. */
  immediate?: boolean;
  /** With immediate: hold the lines hidden until this turns true (the hero waits for the preloader). */
  play?: boolean;
};

/** Each line rises from behind an overflow mask, staggered — the classic editorial headline reveal. */
export function MaskedTextReveal({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.09,
  immediate = false,
  play = true,
}: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const trigger = immediate ? { animate: play ? "show" : "hidden" } : { whileInView: "show", viewport: revealViewport };

  return (
    <Tag className={className} initial="hidden" {...trigger}>
      {lines.map((raw, i) => {
        const line = typeof raw === "string" ? { text: raw } : raw;
        return (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={cn("block will-change-transform", lineClassName, line.className)}
              variants={{
                hidden: reduce ? { opacity: 0 } : { y: "112%", rotate: 2.5 },
                show: reduce
                  ? { opacity: 1, transition: { duration: 0.4, delay: delay + i * stagger } }
                  : {
                      y: "0%",
                      rotate: 0,
                      transition: { type: "spring", stiffness: 90, damping: 18, mass: 0.9, delay: delay + i * stagger },
                    },
              }}
            >
              {line.text}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
