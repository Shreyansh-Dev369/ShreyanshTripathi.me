import { cn } from "@/lib/utils";

type IndexProps = {
  index: string;
  label?: string;
  className?: string;
};

export function SectionIndex({ index, label, className }: IndexProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="type-meta border border-rule-strong/60 bg-paper-elevated px-2 py-0.5 text-ink">
        {index}
      </span>
      {label ? (
        <>
          <span className="h-px w-8 bg-rule-strong/35" aria-hidden="true" />
          <span className="type-meta text-ink-subtle">{label}</span>
        </>
      ) : null}
    </div>
  );
}

export function HandArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-6 w-14 shrink-0 text-ink-muted", className)}
      aria-hidden="true"
    >
      <path
        d="M3 22C16 7 34 4 58 12"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M50 6L59 12.2L49.5 18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandAsterisk({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-5 shrink-0 text-ink", className)}
      aria-hidden="true"
    >
      <path
        d="M12 2.5V21.5M3.8 7.2L20.2 16.8M20.2 7.2L3.8 16.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LanyardClasp({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-9 w-10 text-ink", className)}
      aria-hidden="true"
    >
      <rect
        x="11"
        y="1"
        width="18"
        height="7"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.6"
        style={{ fill: "var(--bg-paper-subtle)" }}
      />
      <path
        d="M20 8V15M14.5 15H25.5L24.5 29C24.4 30.8 22.8 32 21 32H19C17.2 32 15.6 30.8 15.5 29L14.5 15Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        style={{ fill: "var(--bg-paper-elevated)" }}
      />
      <circle cx="20" cy="23.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function DossierGridMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="0.75" />
      <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="0.75" />
      <path
        d="M60 4V116M4 60H116M22 22L98 98M98 22L22 98"
        stroke="currentColor"
        strokeWidth="0.75"
      />
      <circle cx="60" cy="32" r="2.5" fill="currentColor" />
      <circle cx="88" cy="60" r="2.5" fill="currentColor" />
      <circle cx="32" cy="88" r="2.5" fill="currentColor" />
    </svg>
  );
}
