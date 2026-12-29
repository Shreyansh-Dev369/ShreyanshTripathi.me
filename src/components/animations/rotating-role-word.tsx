"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type RotatingRoleWordProps = {
  words: readonly string[];
  intervalMs?: number;
  className?: string;
};

/**
 * Crisp vertical role ticker cycling verified engineering disciplines.
 */
export function RotatingRoleWord({
  words,
  intervalMs = 2800,
  className = "",
}: RotatingRoleWordProps) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || words.length <= 1) return;
    const timer = window.setInterval(
      () => setIndex((prev) => (prev + 1) % words.length),
      intervalMs,
    );
    return () => window.clearInterval(timer);
  }, [prefersReduced, words.length, intervalMs]);

  if (prefersReduced || words.length === 0) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: "60%", opacity: 0, filter: "blur(3px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-60%", opacity: 0, filter: "blur(3px)" }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className={className}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
