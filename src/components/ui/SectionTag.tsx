import { cn } from "@/lib/utils";

/** Mono uppercase eyebrow with an index number, e.g. "02 / Our Core Principle". */
export function SectionTag({
  index,
  children,
  tone = "light",
  className,
}: {
  index?: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mono-tag inline-flex items-center gap-3",
        tone === "light" ? "text-accent" : "text-highlight",
        className,
      )}
    >
      {index && (
        <>
          <span className={tone === "light" ? "text-ink/70" : "text-white/65"}>{index}</span>
          <span aria-hidden className={cn("h-px w-8", tone === "light" ? "bg-ink/20" : "bg-white/20")} />
        </>
      )}
      <span>{children}</span>
    </div>
  );
}
