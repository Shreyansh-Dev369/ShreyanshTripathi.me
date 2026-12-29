import { cn } from "@/lib/utils";

/**
 * Full-width 40px diagonal-hatched architectural band separating major chapters.
 */
export function HatchDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-diagonal-hatch h-8 w-full border-b border-rule bg-paper sm:h-10",
        className,
      )}
    />
  );
}

/**
 * Delicate corner crosshair/bracket ticks (`┌ ┐ └ ┘`) framing key cards & panels.
 */
export function CornerReticles({
  className,
  size = "sm",
  tone = "default",
}: {
  className?: string;
  size?: "sm" | "md";
  tone?: "default" | "accent" | "dark";
}) {
  const dim = size === "md" ? "h-3.5 w-3.5" : "h-2.5 w-2.5";
  const color =
    tone === "accent"
      ? "border-accent"
      : tone === "dark"
        ? "border-paper/45"
        : "border-rule-strong/65";

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      <span
        className={cn("absolute -top-px -left-px border-t-2 border-l-2", dim, color)}
      />
      <span
        className={cn("absolute -top-px -right-px border-t-2 border-r-2", dim, color)}
      />
      <span
        className={cn("absolute -bottom-px -left-px border-b-2 border-l-2", dim, color)}
      />
      <span
        className={cn("absolute -right-px -bottom-px border-r-2 border-b-2", dim, color)}
      />
    </div>
  );
}

/**
 * Concentric right-angle L-frame linework for subtle editorial negative-space depth.
 */
export function ConcentricLFrames({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none select-none", className)}>
      <div className="relative h-28 w-28 sm:h-36 sm:w-36">
        <span className="absolute top-0 right-0 h-full w-full border-t border-r border-rule-strong/20" />
        <span className="absolute top-4 right-4 h-[calc(100%-1rem)] w-[calc(100%-1rem)] border-t border-r border-rule-strong/20" />
        <span className="absolute top-8 right-8 h-[calc(100%-2rem)] w-[calc(100%-2rem)] border-t border-r border-rule-strong/25" />
        <span className="absolute top-12 right-12 h-[calc(100%-3rem)] w-[calc(100%-3rem)] border-t border-r border-accent" />
      </div>
    </div>
  );
}
