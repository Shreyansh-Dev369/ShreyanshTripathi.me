import type { ExperienceTimelinePhase } from "@/types/portfolio";
import { cn } from "@/lib/utils";

type InternshipTimelineProps = {
  phases: readonly ExperienceTimelinePhase[];
  note: string;
  surface?: "dark" | "light";
  compact?: boolean;
};

/**
 * Architectural timeline for July 2026 – October 2026.
 * Horizontal track on desktop; crisp vertical rail on mobile/tablet.
 */
export function InternshipTimeline({
  phases,
  note,
  surface = "dark",
  compact = false,
}: InternshipTimelineProps) {
  const isDark = surface === "dark";

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <p
          className={cn(
            "type-meta",
            isDark ? "text-ink-on-dark-muted" : "text-ink-subtle",
          )}
        >
          Internship Timeline // July – October 2026
        </p>
        <span
          className={cn(
            "font-mono text-[10px] tracking-[0.06em] uppercase",
            isDark ? "text-paper/60" : "text-ink-subtle",
          )}
        >
          04 Focus Phases
        </span>
      </div>

      {/* Desktop horizontal rail / Mobile vertical rail */}
      <ol
        className={cn(
          "relative grid grid-cols-1 gap-6 border-l pl-6 lg:grid-cols-4 lg:gap-0 lg:border-t lg:border-l-0 lg:pt-7 lg:pl-0",
          isDark ? "border-paper/25" : "border-rule-strong/35",
        )}
      >
        {phases.map((phase, idx) => {
          const isEndpoint = idx === 0 || idx === phases.length - 1;
          return (
            <li
              key={phase.index}
              className={cn(
                "relative min-w-0 lg:pr-6",
                idx > 0 && "lg:border-l lg:pl-6",
                idx > 0 && (isDark ? "lg:border-paper/15" : "lg:border-rule"),
              )}
            >
              {/* Node marker */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full border lg:-top-[33px] lg:left-0",
                  idx > 0 && "lg:-left-[5px]",
                  isEndpoint
                    ? isDark
                      ? "border-accent bg-accent"
                      : "border-ink bg-accent"
                    : isDark
                      ? "border-paper/60 bg-ink"
                      : "border-ink bg-paper",
                )}
              />

              <div className="flex items-baseline justify-between gap-2 lg:block">
                <span
                  className={cn(
                    "font-mono text-[11px] font-medium tracking-[0.06em] uppercase tabular-nums",
                    isDark ? "text-accent" : "text-ink",
                  )}
                >
                  {phase.period}
                </span>
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-[0.06em] lg:mt-0.5 lg:block",
                    isDark ? "text-paper/55" : "text-ink-subtle",
                  )}
                >
                  [{phase.index}]
                </span>
              </div>

              <h3
                className={cn(
                  "mt-2 font-display text-base leading-[1.2] font-semibold tracking-[-0.015em] sm:text-[17px]",
                  isDark ? "text-paper" : "text-ink",
                )}
              >
                {phase.title}
              </h3>

              <p
                className={cn(
                  "mt-1.5 text-xs leading-[1.55]",
                  isDark ? "text-ink-on-dark-muted" : "text-ink-muted",
                )}
              >
                {compact ? phase.focus : phase.details}
              </p>
            </li>
          );
        })}
      </ol>

      <p
        className={cn(
          "mt-5 font-mono text-[10px] leading-relaxed tracking-[0.03em]",
          isDark ? "text-paper/60" : "text-ink-subtle",
        )}
      >
        Note: {note}
      </p>
    </div>
  );
}
