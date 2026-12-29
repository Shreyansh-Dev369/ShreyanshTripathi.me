import type { ProjectSlug } from "@/types/portfolio";
import { cn } from "@/lib/utils";

type VisualProps = {
  slug: ProjectSlug;
  compact?: boolean;
  className?: string;
};

/**
 * Original CSS/SVG visual compositions representing each project accurately.
 * Intentionally avoids fabricated product screenshots or fake dashboard metrics.
 */
export function ProjectVisual({ slug, compact = true, className }: VisualProps) {
  if (slug === "shreyanstripathi") {
    return <PortfolioSpecimenVisual compact={compact} className={className} />;
  }
  if (slug === "ageis-x") {
    return <AgeisXPipelineVisual compact={compact} className={className} />;
  }
  return <NbosModularVisual compact={compact} className={className} />;
}

function PortfolioSpecimenVisual({
  compact,
  className,
}: {
  compact: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-paper-grid relative flex flex-col justify-between overflow-hidden border border-rule-strong/25 bg-paper p-5 sm:p-6",
        compact ? "min-h-[250px] sm:min-h-[280px]" : "min-h-[290px] sm:min-h-[340px]",
        className,
      )}
      aria-hidden="true"
    >
      {/* Top drafting spec bar */}
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-[10px] tracking-[0.08em] text-ink-subtle uppercase">
          Design System Specimen
        </span>
        <span className="font-mono text-[10px] tracking-[0.08em] text-ink uppercase">
          12-Col · 4px Base
        </span>
      </div>

      {/* Type pairing & highlight demonstration */}
      <div className="my-6 grid grid-cols-12 items-end gap-4">
        <div className="col-span-8">
          <p className="font-display text-[clamp(3.25rem,6vw,5rem)] leading-[0.86] font-bold tracking-[-0.05em] text-ink">
            Aa<span className="highlighter-mark text-[0.7em] font-semibold">01</span>
          </p>
          <p className="mt-3 font-mono text-[10px] tracking-[0.06em] text-ink-muted uppercase">
            Bricolage · IBM Plex · JetBrains
          </p>
        </div>
        <div className="col-span-4 flex flex-col items-end gap-1.5">
          <span className="font-hand text-xl leading-none text-ink-muted">
            field notes
          </span>
          <div className="grid w-full grid-cols-4 gap-1 border border-rule bg-paper-elevated p-1.5">
            {Array.from({ length: 8 }).map((_, idx) => (
              <span
                key={idx}
                className={cn(
                  "h-3",
                  idx === 0 || idx === 5 ? "bg-accent" : "bg-ink/[0.10]",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Palette strip */}
      <div className="grid grid-cols-4 gap-2 border-t border-rule pt-3">
        {[
          { hex: "#E5DFD3", label: "Paper", bg: "bg-paper border border-rule-strong/30" },
          { hex: "#141412", label: "Ink", bg: "bg-ink" },
          { hex: "#DDF247", label: "Accent", bg: "bg-accent border border-ink/40" },
          { hex: "#F4E48E", label: "Note", bg: "bg-note border border-ink/25" },
        ].map((swatch) => (
          <div key={swatch.hex} className="min-w-0">
            <div className={cn("h-4 w-full", swatch.bg)} />
            <p className="mt-1 truncate font-mono text-[9px] tracking-[0.04em] text-ink-subtle uppercase">
              {swatch.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgeisXPipelineVisual({
  compact,
  className,
}: {
  compact: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border border-rule-dark bg-[#0d0d0b] p-5 text-[#f4f2ec] sm:p-6",
        compact ? "min-h-[250px] sm:min-h-[280px]" : "min-h-[290px] sm:min-h-[340px]",
        className,
      )}
      aria-hidden="true"
    >
      {/* Header strip */}
      <div className="flex items-center justify-between border-b border-paper/15 pb-3">
        <span className="font-mono text-[10px] tracking-[0.1em] text-ink-on-dark-muted uppercase">
          Signal Pipeline // M01 → M14
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-accent uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          FastAPI
        </span>
      </div>

      {/* Crisp schematic SVG of real detection pipeline */}
      <svg
        viewBox="0 0 420 156"
        className="my-5 h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle technical grid */}
        <path
          d="M0 39H420M0 78H420M0 117H420M105 0V156M210 0V156M315 0V156"
          stroke="rgba(246,243,236,0.06)"
          strokeWidth="1"
        />

        {/* Input Node */}
        <rect
          x="8"
          y="54"
          width="66"
          height="48"
          stroke="#F6F3EC"
          strokeOpacity="0.65"
          fill="#141412"
        />
        <text
          x="41"
          y="75"
          textAnchor="middle"
          fill="#DDF247"
          fontSize="9"
          fontFamily="monospace"
        >
          INPUT
        </text>
        <text
          x="41"
          y="90"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="10"
          fontFamily="monospace"
        >
          URL
        </text>

        {/* Branch lines */}
        <path
          d="M74 78H106M106 34V122M106 34H124M106 122H124"
          stroke="#F6F3EC"
          strokeOpacity="0.4"
        />

        {/* ML Branch */}
        <rect x="124" y="14" width="144" height="44" stroke="#DDF247" fill="#141412" />
        <text
          x="196"
          y="32"
          textAnchor="middle"
          fill="#DDF247"
          fontSize="8.5"
          fontFamily="monospace"
        >
          ML BRANCH (LR + SCALER)
        </text>
        <text
          x="196"
          y="47"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="9"
          fontFamily="monospace"
        >
          TF-IDF(3-5) + 23 Struct
        </text>

        {/* Live Indicators Branch */}
        <rect
          x="124"
          y="98"
          width="144"
          height="44"
          stroke="#F6F3EC"
          strokeOpacity="0.55"
          fill="#141412"
        />
        <text
          x="196"
          y="116"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="8.5"
          fontFamily="monospace"
        >
          LIVE PROBES (SSRF SAFE)
        </text>
        <text
          x="196"
          y="131"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="9"
          fontFamily="monospace"
        >
          RDAP · DNS · TLS · DOM
        </text>

        {/* Merge lines */}
        <path
          d="M268 36H294M268 120H294M294 36V120M294 78H318"
          stroke="#DDF247"
          strokeOpacity="0.7"
        />

        {/* Risk Score Output */}
        <rect x="318" y="48" width="94" height="60" fill="#DDF247" />
        <text
          x="365"
          y="72"
          textAnchor="middle"
          fill="#141412"
          fontSize="9"
          fontWeight="700"
          fontFamily="monospace"
        >
          UNIFIED
        </text>
        <text
          x="365"
          y="88"
          textAnchor="middle"
          fill="#141412"
          fontSize="10"
          fontWeight="700"
          fontFamily="monospace"
        >
          RISK SCORE
        </text>
      </svg>

      {/* Honest benchmark context row */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-rule-dark pt-3 font-mono text-[10px] uppercase">
        <span className="text-[#f4f2ec]">
          <strong className="text-accent">95.20%</strong> Acc ·{" "}
          <strong className="text-accent">0.9909</strong> ROC-AUC
        </span>
        <span className="text-ink-on-dark-muted">Offline domain-disjoint eval</span>
      </div>
    </div>
  );
}

function NbosModularVisual({
  compact,
  className,
}: {
  compact: boolean;
  className?: string;
}) {
  const activeModules = ["Tasks", "ERP Core", "CRM", "Finance", "Projects"];
  const plannedV2 = ["HRMS", "Inventory", "Workflows"];

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border border-rule-strong/30 bg-paper-elevated p-5 sm:p-6",
        compact ? "min-h-[250px] sm:min-h-[280px]" : "min-h-[290px] sm:min-h-[340px]",
        className,
      )}
      aria-hidden="true"
    >
      {/* Top spec bar */}
      <div className="flex items-center justify-between border-b border-rule pb-3">
        <span className="font-mono text-[10px] tracking-[0.08em] text-ink-subtle uppercase">
          Module Blueprint // v1.0-phase3
        </span>
        <span className="font-mono text-[10px] text-ink uppercase">Multi-Tenant</span>
      </div>

      {/* Layered OS matrix */}
      <div className="my-5 space-y-2.5">
        {/* Core foundation */}
        <div className="border border-ink bg-ink px-3 py-2 text-center font-mono text-[9.5px] tracking-[0.07em] text-paper uppercase">
          Tenant Isolation · RBAC · Audit · Registry
        </div>

        {/* Implemented V1 modules */}
        <div className="grid grid-cols-5 gap-1.5">
          {activeModules.map((mod) => (
            <div
              key={mod}
              className="flex min-h-[48px] flex-col items-center justify-center border border-ink bg-paper px-1 text-center"
            >
              <span className="mb-1 h-1 w-4 bg-ink" />
              <span className="font-mono text-[9px] leading-tight font-medium text-ink">
                {mod}
              </span>
            </div>
          ))}
        </div>

        {/* AI / RAG layer */}
        <div className="flex items-center justify-between border border-ink/35 bg-accent px-3 py-2 font-mono text-[10px] font-semibold text-accent-ink uppercase">
          <span>AI Assistant · pgvector RAG</span>
          <span>Approval Gate</span>
        </div>

        {/* Planned V2 extensions — dashed! */}
        <div className="grid grid-cols-3 gap-1.5">
          {plannedV2.map((item) => (
            <div
              key={item}
              className="flex min-h-[34px] items-center justify-center border border-dashed border-ink/45 bg-paper-subtle/60 px-2 font-mono text-[9px] tracking-[0.04em] text-ink-subtle uppercase"
            >
              {item} (V2)
            </div>
          ))}
        </div>
      </div>

      {/* Honest legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 font-mono text-[9px] tracking-[0.05em] text-ink-subtle uppercase">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 border border-ink bg-paper" />
          Solid = Implemented
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 border border-dashed border-ink/55 bg-paper-subtle" />
          Dashed = Planned
        </span>
      </div>
    </div>
  );
}
