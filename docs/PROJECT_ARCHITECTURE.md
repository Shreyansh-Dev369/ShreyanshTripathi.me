# Project Architecture — ShreyanshTripathi.me

## 1. Framework & Runtime Stack

| Layer                | Technology                                                               | Version Strategy  | Rationale                                                                                                 |
| :------------------- | :----------------------------------------------------------------------- | :---------------- | :-------------------------------------------------------------------------------------------------------- |
| Framework            | Next.js (App Router + Turbopack)                                         | `16.x` stable     | RSC by default, native image/font optimization, route handlers, metadata/OG API, seamless Vercel hosting. |
| UI Runtime           | React / React DOM                                                        | `19.x` stable     | Required runtime for Next.js 16; modern Server/Client boundary semantics.                                 |
| Language             | TypeScript (`strict: true`)                                              | `5.9.x` / `<6.1`  | Full strict type safety compatible with `eslint-config-next@16.x` peer requirement (`>=4.8.4 <6.1.0`).    |
| Styling              | Tailwind CSS + `@tailwindcss/postcss`                                    | `4.x` stable      | CSS-first `@theme inline` token pipeline, zero JS config drift.                                           |
| UI Utilities         | `clsx`, `tailwind-merge`, `class-variance-authority`                     | Latest stable     | Foundation for composable primitives and future shadcn/ui components.                                     |
| Animation            | `gsap` + `motion` (`motion/react`)                                       | Latest stable     | GSAP ScrollTrigger for scroll-linked editorial choreography; Motion for component/micro-interactions.     |
| Icons                | `lucide-react`                                                           | Latest stable     | Crisp geometric icons matching `1.75` hairline stroke weight.                                             |
| Forms & Validation   | `react-hook-form`, `zod`, `@hookform/resolvers`                          | Latest stable     | Type-safe contact form validation shared between client UI and API route handler.                         |
| Database             | `@supabase/supabase-js` (PostgreSQL)                                     | Latest stable     | Contact inquiry persistence (Prompt 5). No unnecessary auth layer.                                        |
| Linting / Formatting | ESLint (`eslint-config-next`) + Prettier (`prettier-plugin-tailwindcss`) | Latest compatible | Consistent code quality and class ordering.                                                               |
| Testing              | Vitest + Playwright                                                      | Latest stable     | Fast unit/schema tests + real browser smoke, accessibility, and responsive E2E checks.                    |
| Hosting / CI         | Vercel + GitHub Actions                                                  | Managed           | Automatic preview/production deploys on push; CI gates typecheck, lint, test, and build.                  |

> **Why Next.js instead of Vite?**  
> The previous v1 portfolio (`Shreyansh-Portfolio`) used Vite SPA. `ShreyanshTripathi.me` uses Next.js App Router so case studies, metadata, OpenGraph cards, sitemap, robots, and the `/api/contact` backend live cleanly in one type-safe deployable unit with zero separate SPA server workarounds.

---

## 2. Routing Architecture

| Route               | Type                   | Prompt      | Responsibility                                                                                                                                                                          |
| :------------------ | :--------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                 | Server Component       | Prompts 2–3 | Complete editorial monograph homepage with **exact 7 sections**: Hero, About Me, Selected Work (3 projects), Experience (Metrics Mart), Technical Arsenal, Beyond Engineering, Contact. |
| `/about`            | Server Component       | Prompt 5    | Extended biography, engineering philosophy, education, and learning timeline.                                                                                                           |
| `/projects/ageis-x` | Server Component       | Prompt 4    | Deep case study for **AgeIS-X** (problem, ML pipeline, architecture, tech stack, honest limitations, live/repo links).                                                                  |
| `/projects/nbos`    | Server Component       | Prompt 4    | Deep case study for **NBOS** (multi-tenant architecture, RBAC/modules, RAG & AI workflow, honest Phase 4 gaps).                                                                         |
| `/experience`       | Server Component       | Prompt 5    | Dedicated case study for **Metrics Mart Infoline** (verified scope only; unverified details flagged until resume update).                                                               |
| `/contact`          | Server + Client Form   | Prompt 5    | Validated React Hook Form + Zod contact page backed by `POST /api/contact` + Supabase, plus direct links & resume download.                                                             |
| `/api/contact`      | Route Handler (`POST`) | Prompt 5    | Zod server validation, honeypot/rate-limit guard, inserts inquiry into Supabase `contact_inquiries` table using server-only credentials.                                                |

---

## 3. Folder Architecture

```text
ShreyanshTripathi.me/
├── .github/
│   └── workflows/
│       └── ci.yml                       # Lint, typecheck, unit tests, production build
├── docs/
│   ├── DESIGN_DIRECTION.md
│   ├── DESIGN_SYSTEM.md
│   ├── PROJECT_ARCHITECTURE.md
│   ├── DEVELOPMENT_ROADMAP.md
│   ├── CONTENT_REFERENCE.md
│   └── GIT_COMMIT_PLAN.md
├── public/
│   ├── images/                          # (Populated in Prompt 2+ with approved media)
│   ├── projects/                        # (Populated in Prompt 3–4 with real screenshots)
│   └── resume/                          # (User drops latest verified PDF resume here)
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Root HTML, fonts, metadata baseline
│   │   ├── page.tsx                     # Homepage (foundation preview in Prompt 1)
│   │   ├── globals.css                  # Tailwind v4 @theme inline tokens & paper utilities
│   │   ├── about/                       # Added in Prompt 5
│   │   ├── projects/
│   │   │   ├── ageis-x/                 # Added in Prompt 4
│   │   │   └── nbos/                    # Added in Prompt 4
│   │   ├── experience/                  # Added in Prompt 5
│   │   ├── contact/                     # Added in Prompt 5
│   │   └── api/
│   │       └── contact/                 # Added in Prompt 5
│   ├── components/
│   │   ├── layout/                      # Header, Footer, Container, SectionHeader (Prompt 2+)
│   │   ├── sections/                    # 01 Hero .. 07 Contact (Prompts 2–3)
│   │   ├── projects/                    # Folder-tab dossier card, case study blocks (Prompt 3–4)
│   │   ├── animations/                  # GSAP & Motion primitives respecting reduced motion (Prompt 4)
│   │   └── ui/                          # Button, Badge, Input, Hairline primitives (Prompt 2+)
│   ├── data/
│   │   └── site.ts                      # Typed identity, links, navigation & route constants
│   ├── hooks/                           # Custom client hooks (Prompt 3+)
│   ├── lib/
│   │   └── utils.ts                     # `cn()` class merge & formatting helpers
│   └── types/
│       └── portfolio.ts                 # Shared TypeScript interfaces for content modules
├── supabase/
│   └── migrations/
│       └── 20261229000001_create_contact_inquiries.sql
├── tests/
│   ├── setup.ts
│   ├── unit/
│   │   └── utils.test.ts
│   └── e2e/
│       └── smoke.spec.ts
├── .env.example
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── playwright.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── vitest.config.ts
```

> Empty directories are not committed until their corresponding prompt populates them with real modules.

---

## 4. Server vs. Client Component Strategy

- **Default:** Every page, layout, dossier card frame, typography block, skill table, and metadata export stays a **Server Component**.
- **Client Components (`"use client"`)** are strictly scoped to leaf nodes requiring:
  - GSAP ScrollTrigger refs or `motion/react` interactive state
  - Mobile navigation drawer toggle / active scroll-spy indicator
  - React Hook Form + Zod interactive contact form
  - Copy-email clipboard button with transient feedback
- Never wrap the entire `app/layout.tsx` or `app/page.tsx` in `"use client"`.

---

## 5. Data Strategy

- Portfolio content is strongly typed TypeScript data in `src/data/` (zero CMS overhead, zero unnecessary DB round trips for static biographical facts, instant SSG/ISR performance on Vercel).
- Planned data modules:
  - `src/data/site.ts` _(created in Prompt 1)_ — identity, links, nav items, route map
  - `src/data/projects.ts` _(Prompt 3)_ — exactly three featured projects + detailed case-study payloads
  - `src/data/experience.ts` _(Prompt 3/5)_ — Metrics Mart Infoline case study
  - `src/data/skills.ts` _(Prompt 3)_ — 7-group technical arsenal
  - `src/data/about.ts` _(Prompt 3/5)_ — background, philosophy, beyond-engineering notes

---

## 6. Supabase Integration Strategy (Prompt 5)

Supabase PostgreSQL is scoped **strictly** to the contact form (`contact_inquiries`) — no authentication, no user accounts, no dashboard bloat. Because there is no user session or cookie state, `@supabase/ssr` is intentionally omitted; `@supabase/supabase-js` alone handles server-side inserts.

### Security Model

- **RLS enabled + grants revoked** on `public.contact_inquiries` (`20261229000001_create_contact_inquiries.sql` and `20261229000002_harden_contact_inquiries_rls.sql`), with explicit restrictive deny policies for `SELECT`, `INSERT`, `UPDATE`, and `DELETE` for both `anon` and `authenticated` roles.
- **No direct browser inserts:** `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is reserved in `.env.example` for future low-privilege client features only, and is never granted insert rights on `contact_inquiries`, preventing direct PostgREST callers from bypassing server protections.
- Form submissions go exclusively through Next.js `POST /api/contact`, which:
  1. Checks `Content-Type`, same-origin `Origin`, per-IP rate limiting (in-memory best-effort per instance; pair with platform WAF if traffic grows), and max body size (`16 KB`).
  2. Sanitizes plain-text inputs (control/bidi character removal, line-break and whitespace normalization) and validates with Zod matching database `CHECK` constraints.
  3. Applies silent honeypot (`website`) and minimum fill-time (`startedAt`) spam guards.
  4. Initializes a **server-only** Supabase client using `NEXT_PUBLIC_SUPABASE_URL` (or legacy `SUPABASE_URL`) and `SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`) — never prefixed with `NEXT_PUBLIC_`, never imported in any Client Component.
  5. Inserts the row without `.select()` and returns a sanitized JSON acknowledgment with `Cache-Control: no-store`.
- Environment variables are documented in `.env.example` with empty placeholder values. Actual secrets live only in `.env.local` (gitignored) and Vercel Project Environment Variables.

---

## 7. Performance & Accessibility Baseline

- Fonts self-hosted automatically by `next/font/google` (`display: "swap"`, Latin subset).
- Strict `images` optimization via `next/image` (Prompt 2+) with explicit `width`/`height` or `aspect-*` containers to prevent CLS.
- Semantic landmark structure (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`).
- Keyboard navigation + skip-to-content link (Prompt 2) + high-contrast `:focus-visible` states.
- Respect `prefers-reduced-motion: reduce` globally across CSS and animation hooks.
- Security headers baseline configured in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
