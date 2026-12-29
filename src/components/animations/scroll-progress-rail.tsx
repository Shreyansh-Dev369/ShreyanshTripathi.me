"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Restrained 2px reading-progress hairline anchored to the sticky header edge.
 * GPU-composited scaleX only; omitted completely under prefers-reduced-motion.
 */
export function ScrollProgressRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute right-0 -bottom-[1px] left-0 h-[2px] origin-left bg-ink"
    />
  );
}
