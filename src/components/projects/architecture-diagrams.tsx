import type { ProjectSlug } from "@/types/portfolio";

export function ProjectArchitectureDiagram({ slug }: { slug: ProjectSlug }) {
  if (slug === "shreyanstripathi") {
    return <PortfolioArchitectureDiagram />;
  }
  if (slug === "ageis-x") {
    return <AgeisXArchitectureDiagram />;
  }
  return <NbosArchitectureDiagram />;
}

function PortfolioArchitectureDiagram() {
  return (
    <figure className="border border-rule-strong/25 bg-paper-elevated p-4 sm:p-6">
      <svg
        viewBox="0 0 760 230"
        className="h-auto w-full"
        role="img"
        aria-label="ShreyanshTripathi.me Next.js architecture diagram showing Server Components, token layer, interactive client leaves, and planned Supabase contact API"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Static App Router Layer */}
        <rect x="20" y="24" width="210" height="176" stroke="#141412" fill="#F6F3EC" />
        <text x="36" y="48" fill="#66635B" fontSize="10" fontFamily="monospace">
          NEXT.JS APP ROUTER (RSC)
        </text>
        <rect x="36" y="64" width="178" height="30" stroke="#141412" fill="#FBF9F4" />
        <text
          x="125"
          y="83"
          textAnchor="middle"
          fill="#141412"
          fontSize="11"
          fontFamily="monospace"
        >
          / (Homepage 01-03)
        </text>
        <rect x="36" y="104" width="178" height="30" stroke="#141412" fill="#FBF9F4" />
        <text
          x="125"
          y="123"
          textAnchor="middle"
          fill="#141412"
          fontSize="11"
          fontFamily="monospace"
        >
          /projects/[slug] (x3)
        </text>
        <rect
          x="36"
          y="144"
          width="178"
          height="36"
          stroke="#141412"
          strokeDasharray="4 3"
          fill="#ECE7DC"
        />
        <text
          x="125"
          y="166"
          textAnchor="middle"
          fill="#52504A"
          fontSize="10"
          fontFamily="monospace"
        >
          /about · /exp · /contact
        </text>

        {/* Arrows */}
        <path d="M230 92H275M230 144H275" stroke="#141412" strokeWidth="1.2" />

        {/* Middle Foundations */}
        <rect x="275" y="24" width="210" height="84" stroke="#141412" fill="#141412" />
        <text
          x="380"
          y="52"
          textAnchor="middle"
          fill="#DDF247"
          fontSize="10"
          fontFamily="monospace"
        >
          DESIGN TOKENS &amp; FONTS
        </text>
        <text
          x="380"
          y="72"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="11"
          fontFamily="monospace"
        >
          Tailwind v4 @theme inline
        </text>
        <text
          x="380"
          y="90"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="10"
          fontFamily="monospace"
        >
          next/font/google (4 families)
        </text>

        <rect x="275" y="124" width="210" height="76" stroke="#141412" fill="#FBF9F4" />
        <text
          x="380"
          y="148"
          textAnchor="middle"
          fill="#66635B"
          fontSize="10"
          fontFamily="monospace"
        >
          TYPED DATA &amp; CLIENT LEAVES
        </text>
        <text
          x="380"
          y="168"
          textAnchor="middle"
          fill="#141412"
          fontSize="11"
          fontFamily="monospace"
        >
          src/data/* · Header · Motion
        </text>
        <text
          x="380"
          y="185"
          textAnchor="middle"
          fill="#52504A"
          fontSize="10"
          fontFamily="monospace"
        >
          Zero unnecessary client state
        </text>

        {/* Arrow to planned API */}
        <path d="M485 162H530" stroke="#141412" strokeDasharray="4 3" strokeWidth="1.2" />
        <path d="M485 66H530" stroke="#141412" strokeWidth="1.2" />

        {/* CI / Deploy & Planned DB */}
        <rect x="530" y="24" width="210" height="84" stroke="#141412" fill="#DDF247" />
        <text
          x="635"
          y="52"
          textAnchor="middle"
          fill="#141412"
          fontSize="10"
          fontWeight="700"
          fontFamily="monospace"
        >
          QUALITY GATES (CI)
        </text>
        <text
          x="635"
          y="72"
          textAnchor="middle"
          fill="#141412"
          fontSize="11"
          fontFamily="monospace"
        >
          ESLint · Prettier · tsc
        </text>
        <text
          x="635"
          y="90"
          textAnchor="middle"
          fill="#141412"
          fontSize="10"
          fontFamily="monospace"
        >
          Vitest · Next Build
        </text>

        <rect
          x="530"
          y="124"
          width="210"
          height="76"
          stroke="#141412"
          strokeDasharray="4 3"
          fill="#ECE7DC"
        />
        <text
          x="635"
          y="148"
          textAnchor="middle"
          fill="#52504A"
          fontSize="10"
          fontFamily="monospace"
        >
          PLANNED (PHASE 5)
        </text>
        <text
          x="635"
          y="168"
          textAnchor="middle"
          fill="#141412"
          fontSize="11"
          fontFamily="monospace"
        >
          POST /api/contact + Zod
        </text>
        <text
          x="635"
          y="185"
          textAnchor="middle"
          fill="#52504A"
          fontSize="10"
          fontFamily="monospace"
        >
          Supabase RLS (server-only)
        </text>
      </svg>
      <figcaption className="mt-3 border-t border-rule pt-3 font-mono text-[11px] text-ink-subtle">
        FIG 01 — Solid borders denote implemented layers; dashed borders mark planned
        routes and backend integration.
      </figcaption>
    </figure>
  );
}

function AgeisXArchitectureDiagram() {
  return (
    <figure className="border border-paper/20 bg-[#0d0d0b] p-4 text-paper sm:p-6">
      <svg
        viewBox="0 0 760 250"
        className="h-auto w-full"
        role="img"
        aria-label="AgeIS-X architecture diagram showing Next.js client, FastAPI service, SSRF guard, ML pipeline with TF-IDF and 23 features, live RDAP/DNS/TLS/DOM checks, and unified risk output"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Frontend */}
        <rect x="16" y="72" width="132" height="106" stroke="#F6F3EC" fill="#141412" />
        <text
          x="82"
          y="102"
          textAnchor="middle"
          fill="#DDF247"
          fontSize="10"
          fontFamily="monospace"
        >
          NEXT.JS UI
        </text>
        <text
          x="82"
          y="124"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="10.5"
          fontFamily="monospace"
        >
          URL Scanner
        </text>
        <text
          x="82"
          y="142"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="9.5"
          fontFamily="monospace"
        >
          POST /predict
        </text>
        <text
          x="82"
          y="160"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="9"
          fontFamily="monospace"
        >
          + fallback state
        </text>

        <path d="M148 125H182" stroke="#DDF247" strokeWidth="1.4" />

        {/* FastAPI + SSRF Gate */}
        <rect x="182" y="54" width="124" height="142" stroke="#DDF247" fill="#141412" />
        <text
          x="244"
          y="80"
          textAnchor="middle"
          fill="#DDF247"
          fontSize="10"
          fontFamily="monospace"
        >
          FASTAPI CORE
        </text>
        <rect
          x="196"
          y="96"
          width="96"
          height="36"
          stroke="#F6F3EC"
          strokeOpacity="0.6"
          fill="#0d0d0b"
        />
        <text
          x="244"
          y="118"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="9.5"
          fontFamily="monospace"
        >
          SSRF Guard
        </text>
        <rect
          x="196"
          y="144"
          width="96"
          height="36"
          stroke="#F6F3EC"
          strokeOpacity="0.35"
          strokeDasharray="3 3"
          fill="#0d0d0b"
        />
        <text
          x="244"
          y="166"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="9"
          fontFamily="monospace"
        >
          Auth / Redis
        </text>

        {/* Branch to ML + Probes */}
        <path
          d="M306 114H336M336 60V190M336 60H360M336 125H360M336 190H360"
          stroke="#F6F3EC"
          strokeOpacity="0.55"
        />

        {/* ML Pipeline */}
        <rect x="360" y="24" width="214" height="68" stroke="#DDF247" fill="#141412" />
        <text
          x="467"
          y="45"
          textAnchor="middle"
          fill="#DDF247"
          fontSize="9.5"
          fontFamily="monospace"
        >
          ML CLASSIFICATION PIPELINE
        </text>
        <text
          x="467"
          y="63"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="10"
          fontFamily="monospace"
        >
          TF-IDF(3-5) + 23 Struct Features
        </text>
        <text
          x="467"
          y="79"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="9.5"
          fontFamily="monospace"
        >
          Fitted StandardScaler → LogReg
        </text>

        {/* Live Probes */}
        <rect
          x="360"
          y="102"
          width="214"
          height="50"
          stroke="#F6F3EC"
          strokeOpacity="0.65"
          fill="#141412"
        />
        <text
          x="467"
          y="123"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="10"
          fontFamily="monospace"
        >
          RDAP · DNS/DoH · TLS X.509
        </text>
        <text
          x="467"
          y="139"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="9.5"
          fontFamily="monospace"
        >
          Static HTTP Headers &amp; DOM Parser
        </text>

        {/* Engines M02-M14 */}
        <rect
          x="360"
          y="164"
          width="214"
          height="52"
          stroke="#F6F3EC"
          strokeOpacity="0.5"
          strokeDasharray="4 3"
          fill="#141412"
        />
        <text
          x="467"
          y="186"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="9.5"
          fontFamily="monospace"
        >
          MODULES M02 – M13 (PARTIAL)
        </text>
        <text
          x="467"
          y="203"
          textAnchor="middle"
          fill="#B8B3A7"
          fontSize="9"
          fontFamily="monospace"
        >
          Email · File · Payment · Threat Intel
        </text>

        {/* Merge to M14 */}
        <path
          d="M574 58H602M574 127H602M574 190H602M602 58V190M602 125H622"
          stroke="#DDF247"
          strokeWidth="1.2"
        />

        {/* Unified Risk */}
        <rect x="622" y="74" width="122" height="102" fill="#DDF247" />
        <text
          x="683"
          y="108"
          textAnchor="middle"
          fill="#141412"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="monospace"
        >
          M14 UNIFIED
        </text>
        <text
          x="683"
          y="126"
          textAnchor="middle"
          fill="#141412"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          RISK VERDICT
        </text>
        <text
          x="683"
          y="148"
          textAnchor="middle"
          fill="#141412"
          fontSize="9"
          fontFamily="monospace"
        >
          Safe / Suspicious
        </text>
        <text
          x="683"
          y="162"
          textAnchor="middle"
          fill="#141412"
          fontSize="9"
          fontFamily="monospace"
        >
          / Phishing
        </text>
      </svg>
      <figcaption className="mt-3 border-t border-paper/15 pt-3 font-mono text-[11px] text-ink-on-dark-muted">
        FIG 02 — AgeIS-X detection flow grounded in backend/ml/, backend/intelligence/,
        backend/content/, and backend/engines/. Dashed boxes indicate partial/varying
        depth.
      </figcaption>
    </figure>
  );
}

function NbosArchitectureDiagram() {
  return (
    <figure className="border border-rule-strong/25 bg-paper-elevated p-4 sm:p-6">
      <svg
        viewBox="0 0 760 278"
        className="h-auto w-full"
        role="img"
        aria-label="NBOS modular monolith architecture diagram showing Next.js web app, FastAPI tenant-scoped control plane, five implemented V1 modules, AI/RAG layer, PostgreSQL pgvector, and planned V2 modules"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Web client */}
        <rect x="20" y="18" width="720" height="36" stroke="#141412" fill="#F6F3EC" />
        <text
          x="380"
          y="40"
          textAnchor="middle"
          fill="#141412"
          fontSize="11"
          fontFamily="monospace"
        >
          apps/web — Next.js 16 App Router · Role-Aware Dashboards · Vitest · Playwright
        </text>

        <path d="M380 54V72" stroke="#141412" strokeWidth="1.2" />

        {/* Control Plane */}
        <rect x="20" y="72" width="720" height="44" fill="#141412" />
        <text
          x="380"
          y="92"
          textAnchor="middle"
          fill="#DDF247"
          fontSize="10"
          fontFamily="monospace"
        >
          SERVER CONTROL PLANE (apps/api — FastAPI Modular Monolith)
        </text>
        <text
          x="380"
          y="107"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="9.5"
          fontFamily="monospace"
        >
          Argon2id + Rotating Refresh · CSRF · TenantScopedRepository · RBAC · Audit Log ·
          Module Registry
        </text>

        <path d="M380 116V132" stroke="#141412" strokeWidth="1.2" />

        {/* V1 Implemented Modules */}
        {[
          { x: 20, label: "TASKS", sub: "mig 0002" },
          { x: 168, label: "ERP CORE", sub: "mig 0003" },
          { x: 316, label: "CRM", sub: "mig 0004" },
          { x: 464, label: "FINANCE", sub: "mig 0005" },
          { x: 612, label: "PROJECTS", sub: "mig 0006" },
        ].map((mod) => (
          <g key={mod.label}>
            <rect
              x={mod.x}
              y="132"
              width="128"
              height="46"
              stroke="#141412"
              fill="#FBF9F4"
            />
            <text
              x={mod.x + 64}
              y="153"
              textAnchor="middle"
              fill="#141412"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="monospace"
            >
              {mod.label}
            </text>
            <text
              x={mod.x + 64}
              y="168"
              textAnchor="middle"
              fill="#66635B"
              fontSize="9"
              fontFamily="monospace"
            >
              {mod.sub}
            </text>
          </g>
        ))}

        {/* AI Layer */}
        <rect x="20" y="190" width="460" height="36" stroke="#141412" fill="#DDF247" />
        <text
          x="250"
          y="212"
          textAnchor="middle"
          fill="#141412"
          fontSize="10"
          fontWeight="700"
          fontFamily="monospace"
        >
          AI LAYER (0007–0008): RAG + pgvector · SSE Tools · SHA-256 Approval Gate
        </text>

        {/* Data store */}
        <rect x="496" y="190" width="244" height="36" stroke="#141412" fill="#141412" />
        <text
          x="618"
          y="212"
          textAnchor="middle"
          fill="#F6F3EC"
          fontSize="10"
          fontFamily="monospace"
        >
          PostgreSQL 16 + pgvector
        </text>

        {/* Planned V2 / Phase 4 row */}
        <rect
          x="20"
          y="236"
          width="230"
          height="30"
          stroke="#141412"
          strokeDasharray="4 3"
          fill="#ECE7DC"
        />
        <text
          x="135"
          y="255"
          textAnchor="middle"
          fill="#52504A"
          fontSize="9.5"
          fontFamily="monospace"
        >
          PLANNED: ML Models &amp; OCR
        </text>
        <rect
          x="265"
          y="236"
          width="230"
          height="30"
          stroke="#141412"
          strokeDasharray="4 3"
          fill="#ECE7DC"
        />
        <text
          x="380"
          y="255"
          textAnchor="middle"
          fill="#52504A"
          fontSize="9.5"
          fontFamily="monospace"
        >
          PLANNED: Live OAuth / SMTP / MCP
        </text>
        <rect
          x="510"
          y="236"
          width="230"
          height="30"
          stroke="#141412"
          strokeDasharray="4 3"
          fill="#ECE7DC"
        />
        <text
          x="625"
          y="255"
          textAnchor="middle"
          fill="#52504A"
          fontSize="9.5"
          fontFamily="monospace"
        >
          V2: HRMS · Inventory · Workflows
        </text>
      </svg>
      <figcaption className="mt-3 border-t border-rule pt-3 font-mono text-[11px] text-ink-subtle">
        FIG 03 — NBOS v1.0.0-phase3 modular monolith architecture. Solid boxes are
        implemented in repo; dashed boxes represent planned Phase 4 and Version 2
        extensions.
      </figcaption>
    </figure>
  );
}
