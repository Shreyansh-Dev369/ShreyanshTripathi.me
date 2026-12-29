import type { ProjectCaseStudy, ProjectSlug } from "@/types/portfolio";

export const projects: readonly ProjectCaseStudy[] = [
  {
    index: "01",
    slug: "shreyanstripathi",
    href: "/projects/shreyanstripathi",
    title: "ShreyanshTripathi.me",
    fullName: "Personal Engineering Portfolio & Editorial Monograph",
    category: "Personal Portfolio / Creative Development",
    role: "Designer & Full-Stack Engineer",
    year: "2026",
    statusLabel: "Feature-Complete · Local",
    theme: "editorial",
    shortDescription:
      "An archival-paper developer monograph built with Next.js App Router, strict TypeScript, Tailwind CSS v4 tokens, and restrained editorial motion — treating the portfolio itself as a disciplined engineering artifact.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "Vitest",
    ],
    repoUrl: "https://github.com/Shreyansh-Dev369/ShreyanshTripathi.me",
    overview:
      "Most developer portfolios converge on dark-mode SaaS card templates. ShreyanshTripathi.me approaches personal presentation as an editorial engineering publication: warm archival cotton paper, carbon near-black ink, one disciplined acid-lime highlighter accent, and strong typographic hierarchy backed by strict engineering hygiene.",
    repoStatusNote:
      "All seven homepage sections, /about, /experience, /contact, three case studies, custom 404, SEO routes, and the server-only /api/contact handler are implemented locally. Live Supabase submission, resume PDF upload, and Vercel production deployment await external credentials/assets.",
    highlights: [
      {
        label: "Framework",
        value: "Next.js 16",
        context: "App Router, Server Components by default",
      },
      {
        label: "Styling",
        value: "Tailwind v4",
        context: "CSS-first @theme inline token system",
      },
      {
        label: "Accessibility",
        value: "WCAG AA+",
        context: "Skip link, keyboard nav, reduced motion",
      },
      {
        label: "Verification",
        value: "375–1920px",
        context: "Checked in headless Chrome + Vitest",
      },
    ],
    sections: [
      {
        id: "purpose",
        index: "01",
        title: "Purpose & Editorial Direction",
        paragraphs: [
          "This site replaces my older Vite SPA portfolio with a dedicated multi-route Next.js publication built around clarity, honesty, and technical craft. Every visual choice serves reading hierarchy rather than decoration.",
          "The visual language draws from engineering field notebooks and print monographs: subtle 48px drafting grids, 1px hairline rules, sharp 0–4px corners, bracketed monospace indices, and sparing Caveat margin annotations.",
        ],
      },
      {
        id: "typography-color",
        index: "02",
        title: "Typography & Token System",
        paragraphs: [
          "Four Google Fonts load via next/font/google with display swap and CSS variables bound directly inside Tailwind CSS v4 @theme inline: Bricolage Grotesque for expressive display headlines, IBM Plex Sans for technical readability, JetBrains Mono for indices and specs, and Caveat for rare margin notes.",
          "Surface contrast is anchored in warm ivory (#F6F3EC) and carbon ink (#141412, 16.5:1 contrast), alternating with high-contrast dark dossiers where purposeful. Highlighter chartreuse (#DDF247) is always paired with carbon ink (>13:1 contrast) and never used for body text.",
        ],
      },
      {
        id: "architecture",
        index: "03",
        title: "Next.js & TypeScript Architecture",
        paragraphs: [
          "Pages and structural sections remain Server Components by default. Client Components are restricted strictly to interactive leaves: the sticky navigation drawer and scroll-spy, lightweight entrance animations, and the future validated contact form.",
          "Content lives in typed modules under src/data/ rather than an unnecessary CMS or database round-trip. Strict TypeScript with noUncheckedIndexedAccess prevents silent undefined property bugs across data maps and routes.",
        ],
        bullets: [
          "Static generation for homepage and all three case-study routes",
          "Reusable case-study shell and inline SVG architectural diagrams",
          "Security headers (nosniff, DENY frame, strict referrer, permissions policy) in next.config.ts",
          "Custom SVG favicon, skip link, and semantic landmark structure",
        ],
      },
      {
        id: "responsive-a11y",
        index: "04",
        title: "Responsive Design & Accessibility",
        paragraphs: [
          "Every layout is verified at 375px, 390px, 768px, 1440px, and 1920px with zero horizontal overflow, balanced fluid clamp() typography, and touch targets sized at or above 44px on mobile.",
          "Motion stays strictly GPU-composited (transform and opacity), respects prefers-reduced-motion globally via MotionConfig and CSS media rules, and never leaves initial content stuck at opacity 0.",
        ],
      },
      {
        id: "testing-deployment",
        index: "05",
        title: "Maintainability, Quality & Deployment Plan",
        paragraphs: [
          "Code quality gates run ESLint flat config, Prettier with Tailwind class sorting, TypeScript checking, Vitest unit contracts, and Next.js production builds via GitHub Actions CI.",
          "Vercel deployment, sitemap/robots generation, OpenGraph cards, and the server-only Supabase contact handler (/api/contact) are intentionally staged for later phases rather than claimed early.",
        ],
        callout: {
          label: "Honest Scope Note",
          body: "Production deployment to shreyanshtripathi.me, Supabase contact persistence, and the downloadable resume PDF require external credentials/assets before going live.",
        },
      },
    ],
    statusMatrixTitle: "Build Status Snapshot",
    statusMatrix: [
      {
        name: "Design Tokens & Typography",
        scope: "Tailwind v4 @theme, 4 Google Fonts, surface textures",
        status: "implemented",
        note: "Single source of truth in src/app/globals.css.",
      },
      {
        name: "Navigation, Hero & About",
        scope: "Sticky header, mobile drawer, Field Pass, About spread",
        status: "implemented",
        note: "Responsive and Escape/keyboard verified.",
      },
      {
        name: "Selected Work & 3 Case Studies",
        scope: "/projects/shreyanstripathi, ageis-x, nbos",
        status: "implemented",
        note: "Static routes with inline SVG architecture diagrams.",
      },
      {
        name: "CI Pipeline & Unit Tests",
        scope: "GitHub Actions, ESLint, Prettier, Vitest, Playwright specs",
        status: "implemented",
        note: "E2E smoke specs run locally via system Chrome.",
      },
      {
        name: "Experience, Arsenal, Beyond & Contact",
        scope: "Homepage sections 04–07 and /about, /experience, /contact",
        status: "implemented",
        note: "All seven homepage sections and secondary routes implemented and audited.",
      },
      {
        name: "Supabase Contact API & Vercel Launch",
        scope: "POST /api/contact credentials, resume PDF, custom domain deploy",
        status: "partial",
        note: "API route, RLS migration, sitemap, robots, and OG image ready; awaiting env vars, PDF, and Vercel login.",
      },
    ],
    limitations: [
      "Supabase environment variables are not configured locally, so POST /api/contact stays in email-fallback mode (503).",
      "No resume PDF is stored at public/resume/Shreyansh-Tripathi-Resume.pdf yet, and production Vercel deployment is awaiting login/authorization.",
      "Visual compositions use bespoke CSS/SVG blueprints until approved project screenshots are supplied.",
    ],
  },
  {
    index: "02",
    slug: "ageis-x",
    href: "/projects/ageis-x",
    title: "AgeIS-X",
    fullName: "AI-Assisted Cybersecurity & Phishing Detection Platform",
    category: "Cybersecurity / Machine Learning",
    role: "Creator & Lead AI/ML Engineer",
    year: "2026",
    statusLabel: "Active Research Build",
    theme: "cyber",
    shortDescription:
      "Multi-signal phishing detection combining character n-gram TF-IDF (3–5), 23 structural URL features, Logistic Regression, and live RDAP/DNS/TLS/DOM checks behind a FastAPI microservice and Next.js dashboard.",
    stack: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "Next.js",
      "RDAP / DNS / TLS",
    ],
    repoUrl: "https://github.com/Shreyansh-Dev369/AgeIS-X",
    liveUrl: "https://ageis-x.vercel.app/",
    overview:
      "Rule-based blocklists struggle against newly registered or obfuscated phishing domains. AgeIS-X combines classical NLP feature engineering, structural URL heuristics, and live domain/transport/DOM probing inside a FastAPI inference service paired with a Next.js security interface.",
    repoStatusNote:
      "Portfolio/educational research build. Core URL inference, RDAP/DNS/TLS/DOM probing, SSRF guard, and specialized Python engine modules (M02–M14) exist in backend/; several dashboard analytics views use simulated/mock data and are flagged below. No root Dockerfile or .github/workflows directory is currently present in the inspected repository (Render config via render.yaml exists).",
    highlights: [
      {
        label: "Domain-Disjoint Accuracy",
        value: "95.20%",
        context: "Controlled offline benchmark; not a production guarantee",
      },
      {
        label: "ROC-AUC",
        value: "0.9909",
        context: "Domain-disjoint Logistic Regression evaluation",
      },
      {
        label: "URL Features",
        value: "23",
        context: "Structural signals + char TF-IDF (3–5) + StandardScaler",
      },
      {
        label: "Engine Modules",
        value: "14",
        context: "Specialized backend modules (M01–M14); depth varies",
      },
    ],
    sections: [
      {
        id: "problem",
        index: "01",
        title: "Problem Statement",
        paragraphs: [
          "Phishing campaigns spin up fresh domains, punycode lookalikes, excessive subdomains, and deceptive login pages faster than static blocklists can index them.",
          "Purely lexical models miss live infrastructure red flags (brand-new registration dates, weak or mismatched TLS certificates, suspicious HTML forms), while purely rule-based scanners miss subtle character patterns across unfamiliar URLs.",
        ],
      },
      {
        id: "vision",
        index: "02",
        title: "Product Vision",
        paragraphs: [
          "AgeIS-X aims to score risk transparently by fusing multiple independent signals rather than emitting an opaque binary verdict. A user or analyst should see why a URL looks safe, suspicious, or malicious — combining model probability with concrete structural, registration, DNS, TLS, and DOM evidence.",
        ],
      },
      {
        id: "architecture",
        index: "03",
        title: "System Architecture",
        paragraphs: [
          "The repository splits into a Next.js App Router frontend (landing experience, dedicated URL scanner, demo lab, security dashboard views) and a Python FastAPI backend microservice organized under backend/intelligence/, backend/content/, backend/email_intel/, backend/ml/, and backend/engines/.",
          "A request to the URL prediction pipeline runs SSRF safety checks first, extracts lexical/structural features for ML inference, executes live RDAP, DNS-over-HTTPS, TLS X.509, and static HTTP/DOM header inspections, and combines signals into a risk score and verdict.",
        ],
      },
      {
        id: "ml-pipeline",
        index: "04",
        title: "ML Pipeline & Feature Engineering",
        paragraphs: [
          "The core evaluated classification pipeline pairs character n-gram TF-IDF vectorization (n-grams 3–5) with 23 handcrafted structural URL features, scaled with StandardScaler and classified by Logistic Regression.",
          "Character n-grams capture obfuscation tokens, typosquat substrings, and brand spoofing fragments without relying on brittle word boundaries, while Logistic Regression delivers fast, interpretable linear decision weights suited for low-latency API serving.",
        ],
        bullets: [
          "TF-IDF character n-grams (3–5) capturing sub-token spoofing patterns",
          "23 structural URL features (scheme, entropy, punycode, IP literal, homoglyphs, subdomain depth, suspicious keywords, TLD/port indicators)",
          "StandardScaler normalization aligned across training and inference matrices",
          "Rule-based checks plus live RDAP age, DNS/DoH, TLS X.509, and static DOM/header inspection",
        ],
      },
      {
        id: "backend-frontend",
        index: "05",
        title: "Backend & Frontend Implementation",
        paragraphs: [
          "FastAPI exposes typed Pydantic request/response models and coordinates the intelligence layers alongside optional auth, PostgreSQL persistence, and Redis rate-limiting utilities present in backend/. Specialized Python engine modules cover URL/domain risk (M01), content/DOM (M02), email/messaging (M03), endpoint (M04), network (M05), identity (M06), payment/scam (M07), file/malware (M08), visual threat (M09), threat intel (M10), privacy (M11), AI security (M12), behavioural signals (M13), and unified risk scoring (M14).",
          "On the frontend, dedicated URL scanner screens call the FastAPI endpoint directly and fall back cleanly to an 'unknown' limitation state if the backend is unreachable — though the hero fallback noted in the repo's audit requires tightening to match.",
        ],
      },
      {
        id: "evaluation",
        index: "06",
        title: "Evaluation Methodology & Results",
        paragraphs: [
          "Random train/test splits inflate phishing accuracy because identical domains leak across both halves. AgeIS-X therefore uses a domain-disjoint evaluation protocol so domains seen during training do not appear in the test split.",
          "In that controlled domain-disjoint test evaluation, the Logistic Regression + TF-IDF (3–5) + 23 structural features + StandardScaler pipeline achieved 95.20% accuracy and 0.9909 ROC-AUC.",
        ],
        callout: {
          label: "Evaluation Context & Caveat",
          body: "95.20% accuracy and 0.9909 ROC-AUC come from controlled offline domain-disjoint testing — they do NOT guarantee equivalent detection rates against zero-day phishing campaigns, compromised legitimate hosts, or live adversarial evasion.",
        },
      },
      {
        id: "challenge",
        index: "07",
        title: "Engineering Challenge: Training / Inference Scaling Mismatch",
        paragraphs: [
          "A critical engineering bug during model integration was a training-vs-inference scaling mismatch: structural URL features have vastly different numeric scales (e.g., character lengths vs. binary indicators vs. entropy), and mismatched or re-fitted scaling between training and FastAPI inference distorted linear model weights and probability calibration.",
          "Resolving it required persisting the exact fitted StandardScaler artifact alongside the vectorizer and classifier inside the inference pipeline, keeping feature ordering deterministic, and reproducing the domain-disjoint evaluation metrics end-to-end through the inference code path rather than trusting notebook outputs alone.",
        ],
      },
      {
        id: "security-deployment",
        index: "08",
        title: "Security & Deployment Considerations",
        paragraphs: [
          "Because AgeIS-X fetches user-submitted URLs for DOM and header checks, SSRF protection (backend/intelligence/safety.py) is essential to block private IPs, loopback addresses, and unsafe schemes before outbound HTTP requests execute.",
          "Deployment configuration in the inspected GitHub repository includes render.yaml for service hosting and Next.js deployment on Vercel. While Docker containerization and GitHub Actions CI/CD are part of the deployment target plan, no root Dockerfile, docker-compose.yml, or .github/workflows/ directory exists in the current repository snapshot — so they are intentionally marked as planned rather than claimed implemented.",
        ],
      },
      {
        id: "limitations",
        index: "09",
        title: "Current Limitations",
        paragraphs: [
          "The repository's own implementation audit makes clear that several secondary dashboard overview and analytics screens currently render simulated fixture data rather than live persisted backend queries.",
          "Additionally, the repository README notes educational/portfolio scope and lists continuous real-world threat dataset integration, automated retraining pipelines, and full user auth/SaaS wiring as future work. Notice also that live runtime validation_results.json records an SGDClassifier multi-signal engine v1.2.0/v1.3.0 serving alongside the legacy model.pkl and artifacts_v2/ directory — consolidating one canonical serving artifact remains active engineering work.",
        ],
      },
      {
        id: "future",
        index: "10",
        title: "Future Improvements",
        paragraphs: [
          "Next engineering priorities are replacing remaining mocked dashboard telemetry with live PostgreSQL-backed incident histories, consolidating the canonical v2 ML serving artifact, adding root Docker Compose + GitHub Actions CI workflows, integrating scheduled retraining against freshly labeled phishing feeds, and expanding end-to-end tests across all 14 engines.",
        ],
      },
    ],
    statusMatrixTitle: "Module & Platform Verification Matrix",
    statusMatrix: [
      {
        name: "ML URL Pipeline (TF-IDF + 23 Features + Scaler)",
        scope: "backend/ml/pipeline.py, train.py, evaluation_suite.py, artifacts_v2/",
        status: "implemented",
        note: "95.20% accuracy / 0.9909 ROC-AUC in domain-disjoint offline eval.",
      },
      {
        name: "Live Domain, DNS, TLS & DOM Probing",
        scope: "RDAP, DNS-over-HTTPS, TLS X.509, static DOM/headers + SSRF guard",
        status: "implemented",
        note: "Confirmed active in validation_results.json health payload.",
      },
      {
        name: "Dedicated URL Scanner UI",
        scope: "components/url-scanner.tsx -> FastAPI POST /predict",
        status: "implemented",
        note: "Reports 'unknown' safely when backend is offline.",
      },
      {
        name: "14 Specialized Security Engines (M01–M14)",
        scope:
          "URL, content, email, endpoint, network, identity, payment, file, visual, intel, privacy, AI, behavioural, unified risk",
        status: "partial",
        note: "Module files present in backend/engines/ and email_intel/; end-to-end depth and live external feeds vary.",
      },
      {
        name: "Dashboard Analytics & Incident History",
        scope: "app/dashboard/page.tsx & analytics charts",
        status: "partial",
        note: "UI built, currently backed by mock/simulated data per repo audit.",
      },
      {
        name: "Docker, GitHub Actions CI & Retraining Pipeline",
        scope: "Containerized deploy, automated CI, live phishing feed retraining",
        status: "planned",
        note: "render.yaml exists; no root Dockerfile or .github/workflows/ in current snapshot.",
      },
    ],
    limitations: [
      "Evaluation metrics (95.20% / 0.9909 ROC-AUC) reflect controlled offline domain-disjoint tests, not guaranteed real-world protection.",
      "Several dashboard overview and analytics screens use simulated fixture data pending live database integration.",
      "Not yet hardened for commercial enterprise production; README marks it educational/portfolio scope.",
      "Root Dockerfile, docker-compose.yml, and GitHub Actions CI workflows are not yet present in the inspected repository.",
    ],
  },
  {
    index: "03",
    slug: "nbos",
    href: "/projects/nbos",
    title: "NBOS",
    fullName: "Narayana Business Operating System",
    category: "Modular Enterprise Software / AI Platform",
    role: "Creator & Systems Architect",
    year: "2026",
    statusLabel: "Phase 3 Implemented · V2 Planned",
    theme: "modular",
    shortDescription:
      "A configurable multi-tenant business operating system unifying Tasks, ERP Core, CRM, Finance, Projects, and governed RAG/AI workflows inside one modular architecture.",
    stack: [
      "Python 3.12",
      "FastAPI",
      "PostgreSQL 16",
      "pgvector",
      "Next.js 16",
      "Docker Compose",
    ],
    repoUrl: "https://github.com/Shreyansh-Dev369/NBOS",
    liveUrl: "https://nbos-henna.vercel.app",
    overview:
      "Small local businesses, growing companies, and larger enterprises end up stitching together brittle disconnected tools for CRM, tasks, invoicing, ERP, and AI assistants. NBOS is designed as one configurable operating system where organizations enable only the modules they need on top of shared multi-tenant identity, RBAC, and governed AI.",
    repoStatusNote:
      "Repository version 1.0.0-phase3 (last pushed Dec 2026) contains working multi-tenant foundation, 5 business modules, AI/RAG layer with approval-gated actions, Docker Compose, Alembic migrations (0001–0008), and GitHub Actions CI. ML forecasting, live external OAuth/SMTP/MCP syncs, OCR, and V2 modules (HRMS, Inventory) remain explicitly unimplemented/planned.",
    highlights: [
      {
        label: "Core Modules",
        value: "5 Active",
        context: "Tasks, ERP Core, CRM, Finance, Projects",
      },
      {
        label: "Isolation",
        value: "Tenant-Scoped",
        context: "Server-enforced context, RBAC & audit log",
      },
      {
        label: "AI Layer",
        value: "RAG + Gates",
        context: "pgvector retrieval & SHA-256 approval flow",
      },
      {
        label: "DB Migrations",
        value: "0001–0008",
        context: "Alembic + PostgreSQL 16 + pgvector",
      },
    ],
    sections: [
      {
        id: "business-problem",
        index: "01",
        title: "Business Problem",
        paragraphs: [
          "Growing organizations routinely juggle separate SaaS apps for leads, tasks, invoicing, inventory records, and documents. Customer records diverge across tools, permissions drift, and bolted-on AI chatbots lack organization-level access boundaries.",
          "Meanwhile, monolithic ERP suites overwhelm smaller businesses with rigid screens and unused workflows.",
        ],
      },
      {
        id: "product-vision",
        index: "02",
        title: "Product Vision",
        paragraphs: [
          "NBOS follows a single-platform, opt-in module philosophy: 'One platform. Every business. Its own operating system.' Local shops, scaling teams, and multi-department enterprises start on the same secure tenant core and activate modules as operations mature.",
          "Crucially, disabling a module preserves underlying data non-destructively rather than destroying operational records.",
        ],
      },
      {
        id: "modular-architecture",
        index: "03",
        title: "Modular Monolith Architecture",
        paragraphs: [
          "The repository is organized as a clean monorepo: apps/api/ runs a layered FastAPI modular monolith (api, services, domain, db, ai, schemas, core) backed by PostgreSQL 16 with pgvector and Alembic migrations 0001–0008; apps/web/ runs Next.js 16 App Router with strict TypeScript and Tailwind CSS v4.",
          "Every module depends on canonical shared entities rather than duplicating customer or task tables — CRM lead conversion creates a canonical ERPCustomer record shared with Finance invoicing, and shared tasks link cleanly across CRM and Projects.",
        ],
      },
      {
        id: "core-modules",
        index: "04",
        title: "Core Business Modules (V1 Scope)",
        paragraphs: [
          "Five core operational modules plus the cross-module dashboard are implemented in the 1.0.0-phase3 codebase:",
        ],
        bullets: [
          "Shared Task Management (migration 0002): workspace/team/personal/overdue views, List & Kanban UI, labels, comments, cycle-guarded blocking dependencies, and recurrence.",
          "ERP Core (migration 0003): departments, SKU-tracked products and services, transactional stock movements, canonical customers/vendors, and operational sales/purchase records.",
          "CRM (migration 0004): 6-stage pipeline Kanban, leads, transactional idempotent conversion into canonical customer/company/contact entities, deals, and analytics.",
          "Finance (migration 0005): Decimal(14,2) ledger transactions, multi-line server-computed invoices (INV-0001+), partial payment tracking with overpayment guards, CSV & PDF invoice export.",
          "Project Management (migration 0006): object-level project member RBAC (lead/contributor/viewer), milestones, server-derived progress, comments, and activity history.",
          "Role-Aware Business Dashboard: real database aggregates filtered dynamically by both enabled modules and caller RBAC permissions.",
        ],
      },
      {
        id: "rbac-permissions",
        index: "05",
        title: "Multi-Tenant Identity, RBAC & Security",
        paragraphs: [
          "Security is enforced server-side on every tenant-owned route via get_tenant_context and TenantScopedRepository rather than relying on frontend gating.",
          "Authentication combines Argon2id password hashing, short-lived signed HS256 JWT access tokens, opaque SHA-256-hashed rotating refresh tokens, HttpOnly cookies with X-NBOS-CSRF protection, and sliding-window rate limiting.",
          "Per-organization system roles (owner, admin, manager, employee), custom role composition against a canonical permission catalog (including ai.use, ai.knowledge.write, ai.approve, ai.usage.read), last-owner protection, token-based invitations, and immutable security audit events complete the control plane.",
        ],
      },
      {
        id: "ai-automation",
        index: "06",
        title: "AI, RAG & Governed Automation Direction",
        paragraphs: [
          "The implemented AI Business Intelligence layer (migrations 0007–0008) wraps provider-independent Gemini, OpenAI, and fail-closed Unconfigured adapters with timeouts, exponential backoff retries, usage token tracking, and secret redaction.",
          "A permission-aware RAG pipeline accepts .pdf, .docx, .md, and .txt uploads with magic-byte validation, structure-aware chunking, PostgreSQL pgvector similarity search, and immediate deletion purging. The persistent assistant streams via SSE with read-only CRM/ERP/Finance/Task/Project tools, indirect prompt-injection boundaries, and citations.",
          "High-impact AI actions require explicit human approval bound by SHA-256 payload integrity hashing, 24-hour expiry, and replay guards. External MCP integrations, live OAuth/SMTP syncs, broader workflow automation, and trained ML forecasting models remain staged for future phases.",
        ],
      },
      {
        id: "tech-architecture",
        index: "07",
        title: "Technology Stack & CI/CD",
        paragraphs: [
          "Backend: Python >=3.12, FastAPI, Alembic, PostgreSQL 16 + pgvector, Pytest, Ruff, Mypy. Frontend: Next.js 16.5, React 19.3, TypeScript strict, Tailwind CSS v4, Vitest, Playwright. Infrastructure: Docker Compose (infra/docker-compose.yml), production Dockerfiles, env validation script, and GitHub Actions workflows (ci.yml and live-ai-smoke.yml).",
        ],
      },
      {
        id: "scalability",
        index: "08",
        title: "Scalability & Extensibility",
        paragraphs: [
          "Using a modular monolith avoids premature distributed-systems overhead while keeping module boundaries crisp enough to extract services later if load demands it. Tenant-scoped repositories and the persistent module registry make adding future modules (like HRMS or Inventory) additive rather than destructive.",
        ],
      },
      {
        id: "challenges",
        index: "09",
        title: "Development Challenges",
        paragraphs: [
          "Key engineering challenges included keeping canonical customer/task records synchronized transactionally across CRM, ERP, Finance, and Projects without circular coupling; preventing cross-tenant leakage in both relational queries and pgvector RAG retrieval; and designing approval-gated AI actions so untrusted indirect prompt content can never execute state mutations autonomously.",
        ],
      },
      {
        id: "roadmap",
        index: "10",
        title: "Future Roadmap (Phase 4 & Version 2)",
        paragraphs: [
          "Planned next extensions are intentionally separated from implemented Version 1 capabilities. Phase 4 covers trained and validated ML models (lead conversion scoring, sales forecasting, anomaly detection), live external OAuth/SMTP/MCP integration adapters, and OCR for scanned image-only PDFs.",
          "Version 2 ideas include HRMS (payroll, attendance, employee lifecycle), deeper multi-warehouse Inventory Management, statutory tax/compliance accounting, and configurable workflow automation builders.",
        ],
        callout: {
          label: "Accuracy Note",
          body: "NBOS is an active multi-phase platform build. Planned V1/Phase 4 features (ML forecasting, live MCP/OAuth connectors, OCR) and V2 modules (HRMS, multi-warehouse WMS, full workflow automation) are NOT implemented or deployed yet.",
        },
      },
    ],
    statusMatrixTitle: "Implementation Status Matrix",
    statusMatrix: [
      {
        name: "Multi-Tenant Auth, RBAC & Module Registry",
        scope: "Argon2id, JWT/refresh rotation, CSRF, TenantScopedRepository, audit log",
        status: "implemented",
        note: "Verified in NBOS README 1.0.0-phase3 and backend structure.",
      },
      {
        name: "Tasks, ERP Core, CRM, Finance & Projects",
        scope:
          "Migrations 0002–0006, canonical cross-module entities, role-aware dashboard",
        status: "implemented",
        note: "Foundational operational tracking (not statutory accounting/WMS).",
      },
      {
        name: "AI Assistant, pgvector RAG & Approval Gates",
        scope:
          "Migrations 0007–0008, Gemini/OpenAI/fail-closed adapters, SSE, SHA-256 approvals",
        status: "implemented",
        note: "Read-only tools + human-approved mutations; telemetry included.",
      },
      {
        name: "Docker Compose & GitHub Actions CI",
        scope: "infra/docker-compose.yml, ci.yml, live-ai-smoke.yml",
        status: "implemented",
        note: "Ruff, Mypy, Pytest, ESLint, Vitest, Build, Playwright configured.",
      },
      {
        name: "ML Forecasting & Anomaly Models",
        scope: "Lead conversion scoring, sales forecasting, anomaly detection",
        status: "planned",
        note: "Staged for Phase 4; no trained/validated models shipped yet.",
      },
      {
        name: "External OAuth, SMTP, MCP & PDF OCR",
        scope: "Live third-party connectors, scanned PDF text extraction",
        status: "planned",
        note: "Connectors honestly report 'disconnected' until adapters ship.",
      },
      {
        name: "HRMS, Inventory WMS & Workflow Automation",
        scope: "Version 2 modular expansion & statutory compliance accounting",
        status: "planned",
        note: "Longer-term V2 roadmap concepts; not built yet.",
      },
    ],
    limitations: [
      "No trained or validated ML forecasting, lead-scoring, or anomaly-detection models are implemented yet.",
      "External OAuth, SMTP, and MCP connectors remain disconnected stubs until real adapters and credentials are built.",
      "Image-only scanned PDFs return a diagnostic error (OCR not yet implemented).",
      "ERP Core and Finance provide foundational operational tracking — not statutory tax/compliance accounting or multi-warehouse WMS.",
      "Version 2 ideas (HRMS, deeper inventory management, visual workflow automation) are strictly planned concepts.",
    ],
  },
];

export function getProjectBySlug(slug: ProjectSlug): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: ProjectSlug): {
  previous: ProjectCaseStudy;
  next: ProjectCaseStudy;
} {
  const index = projects.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length]!;
  const next = projects[(safeIndex + 1) % projects.length]!;
  return { previous, next };
}
