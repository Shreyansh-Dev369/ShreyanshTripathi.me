"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import type { ExperienceSystemWork } from "@/types/portfolio";
import { CornerReticles } from "@/components/ui/architectural-frame";
import { cn } from "@/lib/utils";

/**
 * Interactive 6-panel horizontal accordion (desktop) / vertical accordion (mobile)
 * for dense internship system breakdowns — inspired by architectural engineering portals.
 */
export function SystemsAccordion({
  systems,
}: {
  systems: readonly ExperienceSystemWork[];
}) {
  const [activeIndex, setActiveIndex] = useState(systems[0]?.index ?? "01");
  const prefersReduced = useReducedMotion();

  return (
    <LayoutGroup>
      <div
        className="relative flex min-h-[380px] flex-col border border-rule-dark bg-contrast-elevated/45 lg:flex-row"
        role="tablist"
        aria-label="Internship engineering work areas"
      >
        <CornerReticles tone="accent" />

        {systems.map((system) => {
          const isOpen = system.index === activeIndex;
          return (
            <motion.div
              key={system.index}
              layout={!prefersReduced}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 280, damping: 32 }
              }
              className={cn(
                "relative min-w-0 overflow-hidden border-b border-rule-dark last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0",
                isOpen
                  ? "bg-contrast-elevated lg:flex-[4.6]"
                  : "bg-transparent hover:bg-contrast-ink/[0.03] lg:flex-[0.68]",
              )}
            >
              {isOpen ? (
                <div
                  role="tabpanel"
                  aria-label={system.area}
                  className="flex h-full flex-col justify-between p-5 sm:p-7"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={system.index}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="flex h-full flex-col justify-between gap-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule-dark pb-3.5">
                          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-accent uppercase">
                            <span>[{system.index} / 06]</span>
                            <span
                              className="h-1 w-1 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>Active Track</span>
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.06em] text-ink-on-dark-muted uppercase">
                            Metrics Mart Infoline
                          </span>
                        </div>

                        <h4 className="mt-5 font-display text-2xl leading-[1.12] font-semibold tracking-[-0.025em] text-contrast-ink sm:text-[1.75rem]">
                          {system.area}
                        </h4>

                        <p className="mt-3 max-w-[58ch] text-sm leading-[1.68] text-ink-on-dark-muted sm:text-[15px]">
                          {system.summary}
                        </p>

                        <dl className="mt-6 grid grid-cols-1 gap-4 border-l-2 border-accent/70 pl-4 sm:grid-cols-2">
                          <div>
                            <dt className="font-mono text-[10px] tracking-[0.08em] text-accent uppercase">
                              My Contribution
                            </dt>
                            <dd className="mt-1.5 text-sm leading-[1.6] text-contrast-ink/90">
                              {system.individualContribution}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-on-dark-muted uppercase">
                              Team Context
                            </dt>
                            <dd className="mt-1.5 text-sm leading-[1.6] text-ink-on-dark-muted">
                              {system.teamContext}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-wrap gap-1.5 border-t border-rule-dark pt-4">
                        {system.tools.map((tool) => (
                          <span
                            key={tool}
                            className="border border-contrast-ink/20 bg-contrast px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-contrast-ink/90 uppercase"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : (
                <button
                  type="button"
                  role="tab"
                  aria-selected={false}
                  onClick={() => setActiveIndex(system.index)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-ink-on-dark-muted uppercase transition-colors hover:text-contrast-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent lg:h-full lg:flex-col lg:px-3 lg:py-6"
                >
                  <span className="text-accent/85 tabular-nums">[{system.index}]</span>
                  <span className="flex-1 truncate lg:flex-none lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl]">
                    {system.area}
                  </span>
                  <span className="text-contrast-ink/40 lg:hidden">+</span>
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
