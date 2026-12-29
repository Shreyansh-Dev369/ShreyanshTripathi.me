"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { heroDossierRows } from "@/data/about";
import { siteConfig } from "@/data/site";
import {
  DossierGridMark,
  HandArrow,
  LanyardClasp,
} from "@/components/ui/editorial-marks";

/**
 * Hanging editorial credential pass inspired by print monographs and press dossiers.
 * Uses only verified identity details — no fake metrics or placeholder IDs.
 */
export function HeroDossier() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center lg:mx-0 lg:ml-auto lg:max-w-[340px]">
      {/* Lanyard strap rising seamlessly to top hairline of hero band on desktop */}
      <div className="flex flex-col items-center" aria-hidden="true">
        <div className="h-6 w-2.5 bg-ink lg:h-14 lg:w-3" />
        <LanyardClasp className="-mt-1" />
      </div>

      <motion.div
        initial={prefersReduced ? false : { opacity: 1, rotate: -1.4, y: 8 }}
        animate={{ opacity: 1, rotate: 0, y: 0 }}
        whileHover={prefersReduced ? undefined : { rotate: -0.6, y: -3 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "50% 0%" }}
        className="surface-dark relative -mt-2 w-full rounded-[3px] border border-ink bg-ink text-paper"
      >
        <div className="p-5 sm:p-6">
          {/* Card top index strip */}
          <div className="flex items-center justify-between border-b border-rule-dark pb-3">
            <span className="font-mono text-[11px] tracking-[0.12em] text-ink-on-dark-muted uppercase">
              Field Pass
            </span>
            <span className="font-mono text-[11px] tracking-[0.08em] text-paper uppercase tabular-nums">
              [ 01 ]
            </span>
          </div>

          {/* Monogram focal emblem */}
          <div className="relative flex items-center justify-between overflow-hidden py-7">
            <DossierGridMark className="absolute -right-7 -bottom-8 h-36 w-36 text-paper/[0.12]" />
            <div className="relative z-10">
              <p className="font-display text-5xl leading-none font-bold tracking-[-0.05em] text-paper sm:text-[3.5rem]">
                ST<span className="text-accent">.</span>
              </p>
              <p className="mt-3 font-mono text-[11px] tracking-[0.08em] text-ink-on-dark-muted uppercase">
                {siteConfig.role}
              </p>
            </div>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center border border-rule-dark">
              <span className="font-mono text-xs text-paper tabular-nums">26</span>
            </div>
          </div>

          {/* Verified identity micro-table */}
          <dl className="divide-y divide-rule-dark border-t border-rule-dark">
            {heroDossierRows.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 py-2.5 text-xs"
              >
                <dt className="font-mono text-[10px] tracking-[0.08em] text-ink-on-dark-muted uppercase">
                  {row.label}
                </dt>
                <dd className="text-right font-sans text-[13px] font-medium text-paper">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Chartreuse footer tab strip */}
        <a
          href={`mailto:${siteConfig.email}`}
          aria-label={`Email ${siteConfig.name}`}
          className="flex min-h-[44px] items-center justify-between border-t border-ink bg-accent px-5 py-2.5 text-ink transition-colors hover:bg-accent-hover sm:px-6"
        >
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] uppercase tabular-nums">
            Edition 2026 — Direct
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0"
            strokeWidth={1.9}
            aria-hidden="true"
          />
        </a>
      </motion.div>

      <div
        className="mt-4 flex items-center gap-2 self-end pr-1 text-ink-muted"
        aria-hidden="true"
      >
        <HandArrow className="h-5 w-10 -scale-x-100 -rotate-12" />
        <p className="type-hand text-ink-muted">engineered like a publication</p>
      </div>
    </div>
  );
}
