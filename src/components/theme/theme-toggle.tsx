"use client";

import { useId } from "react";
import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useTheme } from "@/components/theme/theme-provider";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
  compact?: boolean;
};

/**
 * Tactile segmented Light / Dark mode switcher inspired by precision hardware controls.
 * Each instance scopes its layoutId with useId() so pills never fly between Header and Footer.
 */
export function ThemeToggle({ className, compact = false }: ThemeToggleProps) {
  const { theme, setTheme, mounted } = useTheme();
  const prefersReduced = useReducedMotion();
  const pillId = useId();

  const activeTheme = mounted ? theme : "light";

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={cn(
        "relative inline-flex items-center rounded-full border border-rule-strong/25 bg-paper-subtle/80 p-0.5",
        className,
      )}
    >
      {(
        [
          { id: "light", label: "Light mode", text: "Light", Icon: Sun },
          { id: "dark", label: "Dark mode", text: "Dark", Icon: Moon },
        ] as const
      ).map(({ id, label, text, Icon }) => {
        const isActive = activeTheme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            aria-label={label}
            aria-pressed={isActive}
            className={cn(
              "relative z-10 inline-flex min-h-[32px] items-center justify-center gap-1.5 rounded-full font-mono text-[10px] tracking-[0.06em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink",
              compact ? "min-w-[34px] px-2" : "px-2.5",
              isActive ? "text-accent-ink" : "text-ink-muted hover:text-ink",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={`theme-pill-${pillId}`}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 520, damping: 34 }
                }
                aria-hidden="true"
                className="btn-specular-accent absolute inset-0 -z-10 rounded-full border border-ink/20 bg-accent"
              />
            ) : null}
            <Icon
              className="h-3.5 w-3.5 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            {!compact ? <span>{text}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
