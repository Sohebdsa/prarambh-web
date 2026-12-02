import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a number with the Indian digit grouping used on the source site (1,45,000). */
export function formatIndian(n: number) {
  return Math.round(n).toLocaleString("en-IN");
}

export const spring = { type: "spring", stiffness: 260, damping: 30, mass: 0.8 } as const;
export const softSpring = { type: "spring", stiffness: 120, damping: 20, mass: 1 } as const;
