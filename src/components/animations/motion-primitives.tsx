"use client";

import { MotionConfig, motion, useReducedMotion } from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function PortfolioMotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/**
 * Scroll-triggered editorial reveal for below-the-fold sections.
 * Respects reduced motion and keeps transform/opacity GPU-composited.
 */
export function EditorialReveal({ children, className, delay = 0, y = 14 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Gentle mount entrance for above-the-fold Hero elements.
 * Never delays readability: starts nearly settled with a short crisp ease.
 */
export function HeroEntrance({ children, className, delay = 0 }: Omit<RevealProps, "y">) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
