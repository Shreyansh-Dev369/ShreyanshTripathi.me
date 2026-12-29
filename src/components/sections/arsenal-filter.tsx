"use client";

import { useState } from "react";
import type { SkillCategoryKey, SkillGroup } from "@/types/portfolio";
import { cn } from "@/lib/utils";

type FilterValue = "all" | SkillCategoryKey;

type ArsenalLedgerProps = {
  groups: readonly SkillGroup[];
  totalCount: number;
};

/**
 * Editorial hairline-ruled skill index with optional single-category focus filter.
 * Default state ("all") displays every category and skill immediately without JS hiding.
 */
export function ArsenalLedger({ groups, totalCount }: ArsenalLedgerProps) {
  const [active, setActive] = useState<FilterValue>("all");

  const visibleGroups =
    active === "all" ? groups : groups.filter((group) => group.key === active);

  const filterOptions: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "All Categories", count: totalCount },
    ...groups.map((group) => ({
      value: group.key,
      label: group.shortLabel,
      count: group.items.length,
    })),
  ];

  return (
    <div>
      {/* Minimal underline filter rail */}
      <div
        role="group"
        aria-label="Filter technical skills by category"
        className="flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-rule pb-4 sm:gap-x-2"
      >
        {filterOptions.map((option) => {
          const isSelected = active === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setActive(option.value)}
              aria-pressed={isSelected}
              className={cn(
                "inline-flex min-h-[44px] items-center gap-2 border px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] uppercase transition-colors duration-200 sm:min-h-[38px]",
                isSelected
                  ? "border-ink bg-ink text-paper"
                  : "border-transparent bg-transparent text-ink-muted hover:border-rule-strong/30 hover:bg-paper-subtle/70 hover:text-ink",
              )}
            >
              <span>{option.label}</span>
              <span
                className={cn(
                  "text-[10px] tabular-nums",
                  isSelected ? "text-accent" : "text-ink-subtle",
                )}
              >
                {String(option.count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category ledger bands */}
      <div className="divide-y divide-rule-strong/20 border-b border-rule-strong/20">
        {visibleGroups.map((group) => (
          <section
            key={group.key}
            aria-labelledby={`arsenal-group-${group.key}`}
            className="grid grid-cols-1 gap-7 py-10 sm:py-12 lg:grid-cols-12 lg:gap-x-10"
          >
            {/* Left category header column */}
            <div className="min-w-0 lg:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-2xl leading-none font-bold tracking-[-0.04em] text-ink/25 tabular-nums sm:text-3xl">
                  {group.index}
                </span>
                <h3
                  id={`arsenal-group-${group.key}`}
                  className="font-display text-xl leading-[1.15] font-semibold tracking-[-0.02em] text-ink sm:text-[1.45rem]"
                >
                  {group.label}
                </h3>
              </div>

              <p className="mt-3 max-w-[38ch] text-sm leading-[1.65] text-ink-muted">
                {group.summary}
              </p>

              <p className="type-meta mt-4 text-ink-subtle">
                [{String(group.items.length).padStart(2, "0")} Entries]
              </p>
            </div>

            {/* Right structured index */}
            <div className="min-w-0 lg:col-span-8">
              {group.layout === "proficiency" ? (
                <div className="divide-y divide-rule border-y border-rule-strong/25 bg-paper-elevated">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-6"
                    >
                      <div className="sm:col-span-5">
                        <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                          {item.name}
                        </span>
                        {item.proficiency ? (
                          <div className="mt-2">
                            <span
                              className={cn(
                                "inline-flex items-center border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] uppercase",
                                item.proficiency === "Intermediate"
                                  ? "border-ink bg-accent text-ink"
                                  : "border-rule-strong/35 bg-paper-subtle text-ink-muted",
                              )}
                            >
                              {item.proficiency}
                            </span>
                          </div>
                        ) : null}
                      </div>

                      <div className="sm:col-span-7">
                        <p className="text-sm leading-[1.62] font-medium text-ink">
                          {item.context}
                        </p>
                        {item.note ? (
                          <p className="mt-1 font-mono text-[11px] leading-relaxed text-ink-subtle">
                            {item.note}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="grid grid-cols-1 border-t border-l border-rule sm:grid-cols-2">
                  {group.items.map((item, idx) => {
                    const isTrailingOdd =
                      group.items.length % 2 === 1 && idx === group.items.length - 1;
                    return (
                      <li
                        key={item.name}
                        className={cn(
                          "group flex min-w-0 flex-col justify-between border-r border-b border-rule bg-paper-elevated/60 px-4 py-3.5 transition-colors duration-150 hover:bg-paper-elevated sm:px-5 sm:py-4",
                          isTrailingOdd && "sm:col-span-2",
                        )}
                      >
                        <span className="flex items-start justify-between gap-3">
                          <span className="font-sans text-[15px] font-medium text-ink">
                            {item.name}
                          </span>
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink/20 transition-colors duration-150 group-hover:bg-accent group-hover:ring-1 group-hover:ring-ink"
                          />
                        </span>
                        <span className="mt-1 font-mono text-[11px] leading-[1.45] text-ink-subtle">
                          {item.context}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
