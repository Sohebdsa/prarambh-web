"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "light" | "dark";

const variants: Record<Variant, string> = {
  primary: "bg-obsidian text-paper hover:bg-surface-2",
  ghost: "border border-obsidian/15 bg-transparent text-ink hover:border-obsidian/40",
  light: "bg-paper text-obsidian hover:bg-highlight",
  dark: "border border-white/15 bg-white/5 text-paper hover:bg-white/10",
};

type Props = {
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: Variant;
  strength?: number;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  type?: "button" | "submit";
} & Omit<HTMLMotionProps<"div">, "onClick" | "children">;

/** Wraps a link or button with cursor-pull spring physics; the label lags slightly for depth. */
export function MagneticButton({
  href,
  external,
  onClick,
  variant = "primary",
  strength = 0.35,
  className,
  children,
  ariaLabel,
  type = "button",
  ...rest
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.6 });
  const ix = useTransform(sx, (v) => v * 0.45);
  const iy = useTransform(sy, (v) => v * 0.45);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = (
    <motion.span style={{ x: ix, y: iy }} className="relative z-10 inline-flex items-center gap-2.5">
      {children}
    </motion.span>
  );

  const shared = cn(
    // active:scale gives instant press feedback on touch (the magnet only follows a mouse).
    "group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full px-6 text-sm font-semibold transition-[color,background-color,border-color,scale] duration-150 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
    variants[variant],
    className,
  );

  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x: sx, y: sy }} className="inline-flex" {...rest}>
      {href ? (
        <a
          href={href}
          className={shared}
          aria-label={ariaLabel}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} className={shared} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
