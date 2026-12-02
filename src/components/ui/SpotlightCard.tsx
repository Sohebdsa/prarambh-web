import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
};

/** Flat bordered card. Hover only firms up the border: no cursor glow or gradient ring. */
export function SpotlightCard({ children, className, tone = "dark" }: Props) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[28px] border transition-colors duration-300",
        tone === "dark" ? "border-white/15 bg-white/[0.04] hover:border-white/35" : "border-obsidian/15 bg-paper hover:border-obsidian/40",
        className,
      )}
    >
      {children}
    </div>
  );
}
