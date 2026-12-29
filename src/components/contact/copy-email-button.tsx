"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyEmailButtonProps = {
  email: string;
  className?: string;
  variant?: "light" | "dark";
};

export function CopyEmailButton({
  email,
  className,
  variant = "light",
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={
        status === "copied"
          ? `Copied ${email} to clipboard`
          : `Copy email address ${email}`
      }
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[2px] border px-4 py-2 font-mono text-xs tracking-[0.04em] uppercase transition-colors duration-200",
        variant === "dark"
          ? "border-contrast-ink/30 bg-contrast-ink/[0.04] text-contrast-ink hover:border-accent hover:text-accent"
          : "border-rule-strong/35 bg-paper-elevated text-ink hover:border-ink hover:bg-paper-subtle",
        className,
      )}
    >
      {status === "copied" ? (
        <>
          <Check
            className="h-3.5 w-3.5 text-status-ok"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Copied</span>
        </>
      ) : status === "error" ? (
        <span>Copy failed</span>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
