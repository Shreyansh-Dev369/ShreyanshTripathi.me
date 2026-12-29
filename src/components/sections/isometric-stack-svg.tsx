"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type StackLayer = {
  id: string;
  index: string;
  label: string;
  tools: string;
  z: number;
};

const STACK_LAYERS: readonly StackLayer[] = [
  {
    id: "ui",
    index: "04",
    label: "Interface & Web",
    tools: "Next.js · React · TypeScript · Tailwind",
    z: 96,
  },
  {
    id: "api",
    index: "03",
    label: "Services & APIs",
    tools: "FastAPI · REST · Async Python · Auth",
    z: 64,
  },
  {
    id: "ml",
    index: "02",
    label: "AI, ML & RAG",
    tools: "Scikit-learn · TF-IDF · pgvector · Eval",
    z: 32,
  },
  {
    id: "data",
    index: "01",
    label: "Data & Hosting",
    tools: "PostgreSQL · MySQL · Docker · CI/CD",
    z: 0,
  },
];

// True isometric projection: x' = (x - y) * sqrt(3)/2, y' = (x + y)/2 - z
const S = Math.sqrt(3) / 2;
function iso(x: number, y: number, z: number): string {
  return `${((x - y) * S).toFixed(1)},${((x + y) / 2 - z).toFixed(1)}`;
}

/**
 * Interactive dimension-driven isometric 4-layer stack diagram.
 * Dual-theme SVG using CSS variables; click/hover layers to inspect stack focus.
 */
export function IsometricStackSvg({ className }: { className?: string }) {
  const [activeId, setActiveId] = useState<string>("ml");
  const active = STACK_LAYERS.find((l) => l.id === activeId) ?? STACK_LAYERS[2]!;

  const halfW = 54;
  const halfD = 38;
  const h = 11;

  return (
    <div
      className={cn(
        "border border-rule bg-paper-elevated p-4 sm:p-5",
        className,
      )}
    >
      <div className="mb-3 flex items-center justify-between border-b border-rule pb-2.5">
        <span className="font-mono text-[10px] tracking-[0.1em] text-ink-subtle uppercase">
          System Stack // Exploded View
        </span>
        <span className="font-mono text-[10px] tracking-[0.06em] text-ink uppercase">
          [{active.index}]
        </span>
      </div>

      <svg
        viewBox="-88 -122 176 178"
        className="mx-auto block h-auto w-full max-w-[270px]"
        role="img"
        aria-label="Exploded isometric diagram of four engineering layers: Interface, Services, AI/ML/RAG, and Data/Hosting."
      >
        <title>Engineering Stack — Exploded Isometric Assembly</title>
        {/* Draw bottom-to-top for correct painter's order */}
        {[...STACK_LAYERS].reverse().map((layer) => {
          const isSelected = layer.id === activeId;
          const z0 = layer.z;
          const z1 = layer.z + h;
          const lift = isSelected ? 5 : 0;

          const topFace = [
            iso(-halfW, -halfD, z1 + lift),
            iso(halfW, -halfD, z1 + lift),
            iso(halfW, halfD, z1 + lift),
            iso(-halfW, halfD, z1 + lift),
          ].join(" ");
          const rightFace = [
            iso(halfW, -halfD, z0 + lift),
            iso(halfW, halfD, z0 + lift),
            iso(halfW, halfD, z1 + lift),
            iso(halfW, -halfD, z1 + lift),
          ].join(" ");
          const leftFace = [
            iso(-halfW, halfD, z0 + lift),
            iso(halfW, halfD, z0 + lift),
            iso(halfW, halfD, z1 + lift),
            iso(-halfW, halfD, z1 + lift),
          ].join(" ");

          return (
            <g
              key={layer.id}
              onClick={() => setActiveId(layer.id)}
              onMouseEnter={() => setActiveId(layer.id)}
              className="cursor-pointer"
              style={{ transition: "opacity 160ms ease" }}
            >
              <polygon
                points={leftFace}
                style={{
                  fill: isSelected ? "var(--bg-accent)" : "var(--bg-paper-subtle)",
                  stroke: "var(--fg-ink)",
                  strokeOpacity: isSelected ? 0.9 : 0.42,
                  strokeWidth: isSelected ? 1.1 : 0.75,
                }}
              />
              <polygon
                points={rightFace}
                style={{
                  fill: isSelected ? "var(--bg-accent-hover)" : "var(--bg-paper)",
                  stroke: "var(--fg-ink)",
                  strokeOpacity: isSelected ? 0.9 : 0.42,
                  strokeWidth: isSelected ? 1.1 : 0.75,
                }}
              />
              <polygon
                points={topFace}
                style={{
                  fill: isSelected ? "var(--bg-accent)" : "var(--bg-paper-elevated)",
                  stroke: "var(--fg-ink)",
                  strokeOpacity: isSelected ? 1 : 0.52,
                  strokeWidth: isSelected ? 1.25 : 0.85,
                }}
              />
              {/* Subtle layer index mark on top face */}
              <text
                x={0}
                y={-(z1 + lift) + 3}
                textAnchor="middle"
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight={isSelected ? "700" : "500"}
                style={{
                  fill: isSelected ? "var(--fg-accent-ink)" : "var(--fg-ink-muted)",
                }}
              >
                {layer.index} · {layer.label.split(" ")[0]?.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Interactive layer selector readout */}
      <div className="mt-3 border-t border-rule pt-3">
        <div className="flex flex-wrap gap-1">
          {STACK_LAYERS.map((layer) => {
            const isSelected = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                aria-pressed={isSelected}
                className={cn(
                  "rounded-[2px] border px-2 py-1 font-mono text-[9.5px] tracking-[0.04em] uppercase transition-colors",
                  isSelected
                    ? "border-ink/40 bg-accent font-semibold text-accent-ink"
                    : "border-rule bg-transparent text-ink-subtle hover:border-rule-strong/40 hover:text-ink",
                )}
              >
                {layer.index}
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-xs font-semibold text-ink">{active.label}</p>
        <p className="mt-0.5 font-mono text-[10.5px] leading-relaxed text-ink-muted">
          {active.tools}
        </p>
      </div>
    </div>
  );
}
