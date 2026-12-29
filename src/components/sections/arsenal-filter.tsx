"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { SkillCategoryKey, SkillGroup } from "@/types/portfolio";
import { CornerReticles } from "@/components/ui/architectural-frame";
import { cn } from "@/lib/utils";

type FilterValue = "all" | SkillCategoryKey;

type ArsenalLedgerProps = {
  groups: readonly SkillGroup[];
  totalCount: number;
};

/**
 * Hairline-ruled skill ledger with animated category pill, quick search,
 * and honest qualitative scope blocks (no fake percentages).
 */
export function ArsenalLedger({ groups, totalCount }: ArsenalLedgerProps) {
  const [active, setActive] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");
  const prefersReduced = useReducedMotion();

  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = groups
    .filter((group) => active === "all" || group.key === active)
    .map((group) => ({
      ...group,
      items: normalizedQuery
        ? group.items.filter((item) =>
            `${item.name} ${item.context} ${item.note ?? ""}`
              .toLowerCase()
              .includes(normalizedQuery),
          )
        : group.items,
    }))
    .filter((group) => group.items.length > 0);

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
      {/* Filter rail + quick search bar */}
      <div className="flex flex-col gap-4 border-b border-rule pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter technical skills by category"
          className="flex flex-wrap items-center gap-1.5"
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
                  "relative z-10 inline-flex min-h-[40px] items-center gap-2 rounded-[3px] border px-3 py-1.5 font-mono text-[11px] tracking-[0.04em] uppercase transition-colors duration-150",
                  isSelected
                    ? "border-ink/40 text-accent-ink"
                    : "border-transparent bg-transparent text-ink-muted hover:border-rule-strong/30 hover:bg-paper-subtle/70 hover:text-ink",
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="arsenal-filter-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    aria-hidden="true"
                    className="btn-specular-accent absolute inset-0 -z-10 rounded-[2px] bg-accent"
                  />
                ) : null}
                <span>{option.label}</span>
                <span
                  className={cn(
                    "text-[10px] tabular-nums",
                    isSelected ? "text-accent-ink/80" : "text-ink-subtle",
                  )}
                >
                  {String(option.count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Fast keyword search across all entries */}
        <label className="relative flex w-full items-center lg:max-w-[260px]">
          <Search
            className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter skills (e.g. FastAPI)"
            aria-label="Search technical skills"
            className="min-h-[40px] w-full rounded-[3px] border border-rule bg-paper-elevated py-1.5 pr-8 pl-9 font-mono text-[11px] text-ink placeholder:text-ink-subtle focus-visible:border-ink focus-visible:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-ink-subtle hover:bg-paper-subtle hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </label>
      </div>

      {/* Category ledger bands */}
      {visibleGroups.length === 0 ? (
        <div className="border-b border-rule py-14 text-center">
          <p className="font-display text-lg font-medium text-ink">
            No matching entries for &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 font-mono text-xs text-ink-subtle">
            Try clearing the filter or searching for another stack tool.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-rule-strong/20 border-b border-rule-strong/20">
          {visibleGroups.map((group) => (
            <section
              key={group.key}
              aria-labelledby={`arsenal-group-${group.key}`}
              className="grid grid-cols-1 gap-7 py-10 sm:py-12 lg:grid-cols-12 lg:gap-x-10"
            >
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

              <div className="min-w-0 lg:col-span-8">
                {group.layout === "proficiency" ? (
                  <div className="relative divide-y divide-rule border border-rule-strong/25 bg-paper-elevated">
                    <CornerReticles />
                    {group.items.map((item) => {
                      const filled = item.proficiency === "Intermediate" ? 2 : 1;
                      return (
                        <div
                          key={item.name}
                          className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-12 sm:items-center sm:gap-6 sm:p-6"
                        >
                          <div className="sm:col-span-5">
                            <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                              {item.name}
                            </span>
                            {item.proficiency ? (
                              <div className="mt-2.5 flex items-center gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="inline-flex items-center gap-1"
                                >
                                  {[1, 2, 3].map((step) => (
                                    <span
                                      key={step}
                                      className={cn(
                                        "h-2 w-4 border",
                                        step <= filled
                                          ? "border-ink/40 bg-accent"
                                          : "border-rule-strong/25 bg-paper-subtle",
                                      )}
                                    />
                                  ))}
                                </span>
                                <span
                                  className={cn(
                                    "inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] uppercase",
                                    item.proficiency === "Intermediate"
                                      ? "border-ink/30 bg-accent text-accent-ink"
                                      : "border-rule-strong/30 bg-paper-subtle text-ink-muted",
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
                      );
                    })}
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
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-ink/25 transition-colors duration-150 group-hover:bg-accent group-hover:ring-1 group-hover:ring-ink/40"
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
      )}
    </div>
  );
}
