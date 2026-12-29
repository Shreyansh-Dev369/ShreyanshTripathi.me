"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { heroDossierRows } from "@/data/about";
import { siteConfig } from "@/data/site";
import {
  DossierGridMark,
  HandArrow,
  LanyardClasp,
} from "@/components/ui/editorial-marks";
import { CornerReticles } from "@/components/ui/architectural-frame";

/**
 * Deterministic barcode canvas encoded from the engineer's handle/edition.
 * Crisp at HiDPI; zero fake ID numbers.
 */
function BarcodeCanvas({ value }: { value: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = 132;
    const h = 28;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = "rgba(244, 242, 236, 0.85)";
    let x = 0;
    let i = 0;
    while (x < w - 2) {
      const code = value.charCodeAt(i % value.length);
      const barW = ((code + i * 7) % 3) + 1;
      const gap = ((code * 3 + i) % 3) + 1.5;
      if (i % 2 === 0 || (code + i) % 5 === 0) {
        ctx.fillRect(x, 0, barW, h - (i % 7 === 0 ? 4 : 0));
      }
      x += barW + gap;
      i++;
    }
  }, [value]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="h-7 w-[132px] shrink-0 opacity-90"
    />
  );
}

/**
 * Hanging physical credential pass with subtle 3D pointer-tilt, specular sheen,
 * corner reticles, and live barcode canvas.
 */
export function HeroDossier() {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(25);

  const rotateX = useSpring(rawRotX, { stiffness: 180, damping: 20, mass: 0.4 });
  const rotateY = useSpring(rawRotY, { stiffness: 180, damping: 20, mass: 0.4 });
  const sheen = useMotionTemplate`radial-gradient(280px circle at ${glowX}% ${glowY}%, rgba(221, 242, 71, 0.14), transparent 65%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotY.set((px - 0.5) * 9);
    rawRotX.set((0.5 - py) * 7);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rawRotX.set(0);
    rawRotY.set(0);
    glowX.set(50);
    glowY.set(25);
  };

  return (
    <div
      className="relative mx-auto flex w-full max-w-[360px] flex-col items-center lg:mx-0 lg:ml-auto lg:max-w-[348px]"
      style={{ perspective: 960 }}
    >
      {/* Lanyard strap rising seamlessly to top hairline */}
      <div className="flex flex-col items-center" aria-hidden="true">
        <div className="h-6 w-2.5 border-x border-rule-dark bg-contrast lg:h-14 lg:w-3" />
        <LanyardClasp className="-mt-1" />
      </div>

      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReduced
            ? { transformOrigin: "50% 0%" }
            : { transformOrigin: "50% 0%", rotateX, rotateY }
        }
        className="surface-dark relative -mt-2 w-full rounded-[3px] border border-rule-dark bg-contrast text-contrast-ink shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)]"
      >
        <CornerReticles tone="accent" />
        {!prefersReduced ? (
          <motion.div
            aria-hidden="true"
            style={{ background: sheen }}
            className="pointer-events-none absolute inset-0 rounded-[3px]"
          />
        ) : null}

        <div className="relative p-5 sm:p-6">
          {/* Card top index strip */}
          <div className="flex items-center justify-between border-b border-rule-dark pb-3">
            <span className="font-mono text-[10px] tracking-[0.14em] text-ink-on-dark-muted uppercase">
              Field Pass // Engineer
            </span>
            <span className="font-mono text-[10px] tracking-[0.08em] text-accent uppercase tabular-nums">
              [ 01 ]
            </span>
          </div>

          {/* Monogram focal emblem */}
          <div className="relative flex items-center justify-between overflow-hidden py-7">
            <DossierGridMark className="absolute -right-7 -bottom-8 h-36 w-36 text-contrast-ink/[0.12]" />
            <div className="relative z-10">
              <p className="font-display text-5xl leading-none font-bold tracking-[-0.05em] text-contrast-ink sm:text-[3.5rem]">
                ST<span className="text-accent">.</span>
              </p>
              <p className="mt-3 font-mono text-[10px] tracking-[0.1em] text-ink-on-dark-muted uppercase">
                {siteConfig.role}
              </p>
            </div>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center border border-accent/45 bg-accent/[0.08]">
              <span className="font-mono text-xs text-accent tabular-nums">26</span>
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
                <dd className="text-right font-sans text-[13px] font-medium text-contrast-ink">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Barcode strip */}
          <div className="mt-4 flex items-end justify-between gap-3 border-t border-rule-dark pt-3.5">
            <div>
              <p className="font-mono text-[9px] tracking-[0.12em] text-ink-on-dark-muted uppercase">
                Index Ref
              </p>
              <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-contrast-ink">
                ST-MUM-2026
              </p>
            </div>
            <BarcodeCanvas value="SHREYANSH-DEV369-2026" />
          </div>
        </div>

        {/* High-contrast chartreuse direct-email footer strip */}
        <a
          href={`mailto:${siteConfig.email}`}
          aria-label={`Email ${siteConfig.name}`}
          className="btn-specular-accent flex min-h-[44px] items-center justify-between border-t border-ink/30 bg-accent px-5 py-2.5 text-accent-ink transition-colors hover:bg-accent-hover sm:px-6"
        >
          <span className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase tabular-nums">
            Edition 2026 — Email Direct
          </span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0"
            strokeWidth={2}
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
