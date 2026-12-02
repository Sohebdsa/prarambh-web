"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { Metric } from "@/lib/content";
import { formatIndian } from "@/lib/utils";

function render(metric: Metric, v: number) {
  const body =
    metric.format === "indian" ? formatIndian(v) : metric.format === "decimal" ? v.toFixed(2) : Math.round(v).toString();
  return `${metric.prefix ?? ""}${body}${metric.suffix ?? ""}`;
}

/** Counts up to the exact published figure once in view; always settles on the source string. */
export function RollingCounter({ metric, className }: { metric: Metric; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduce) {
      node.textContent = metric.display;
      return;
    }
    const controls = animate(0, metric.value, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = render(metric, v);
      },
      onComplete: () => {
        node.textContent = metric.display;
      },
    });
    return () => controls.stop();
  }, [inView, metric, reduce]);

  return (
    <span ref={ref} className={className} aria-label={metric.display}>
      {metric.display}
    </span>
  );
}
