# ShreyanshTripathi.me

Personal developer portfolio and editorial engineering monograph for **Shreyansh Tripathi** — AI/ML Engineer based in Mumbai, India.

> _"I build intelligent systems, machine learning applications and software products that solve real-world problems."_

- **Domain:** [https://shreyanshtripathi.me](https://shreyanshtripathi.me)
- **Repository:** [Shreyansh-Dev369/ShreyanshTripathi.me](https://github.com/Shreyansh-Dev369/ShreyanshTripathi.me)

---

## Status

**All 6 Implementation Phases Complete Locally.**  
All seven homepage sections, `/about`, `/experience`, `/contact`, three project case studies, custom 404 page, SEO routes, GitHub Actions CI, and the server-only `/api/contact` handler are implemented and audited. Production deployment awaits Vercel login/authorization, optional Supabase credentials, and the verified resume PDF.

## Key Features

- **Editorial 7-Section Homepage (`/`):** Hero, About Me, Selected Work (3 dossiers), Experience (Metrics Mart Infoline), Technical Arsenal (5 hairline-ruled categories with interactive filter), Beyond Engineering, and Contact.
- **Dedicated Routes:** `/about`, `/experience` (detailed internship case study), `/contact`, `/projects/shreyanstripathi`, `/projects/ageis-x`, `/projects/nbos`, plus custom editorial 404 (`not-found.tsx`).
- **Honest Contact Pipeline (`POST /api/contact`):** Shared Zod validation, plain-text server sanitization, server-only Supabase insert (`SUPABASE_SECRET_KEY`, with legacy `SUPABASE_SERVICE_ROLE_KEY` fallback), hardened RLS migrations denying all `anon`/`authenticated` access, honeypot, timing check, same-origin check, and per-IP sliding-window rate limiting. Automatically stays in email-fallback mode (`503 NOT_CONFIGURED`) until credentials are supplied.
- **Dynamic Resume Check:** Serves `/resume/Shreyansh-Tripathi-Resume.pdf` only when the verified file exists; otherwise displays an honest pending-upload status.
- **SEO & Metadata:** Per-route titles, descriptions, canonical URLs, OpenGraph/Twitter tags, dynamic 1200×630 `opengraph-image.tsx`, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD.
- **Security Headers:** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Strict-Transport-Security`, and `Permissions-Policy`.

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript (`strict`)
- **Styling:** Tailwind CSS v4 (`@theme inline` CSS-first tokens)
- **Typography:** Bricolage Grotesque, IBM Plex Sans, JetBrains Mono, Caveat (`next/font/google`)
- **Motion:** Motion (`motion/react`) with global `prefers-reduced-motion` support
- **Icons & Forms:** Lucide React, React Hook Form, Zod, `@hookform/resolvers`
- **Database:** `@supabase/supabase-js` (server-only, scoped to `contact_inquiries`; `@supabase/ssr` is intentionally omitted since there is no user auth or cookie session)
- **Quality & CI:** ESLint, Prettier, Vitest, Playwright, GitHub Actions

## Project Structure

```text
├── .github/workflows/ci.yml        # Least-privilege CI (lint, typecheck, format, unit, build)
├── supabase/migrations/            # contact_inquiries table + strict RLS
├── src/
│   ├── app/                        # Routes: /, /about, /experience, /contact, /projects/*, /api/contact
│   ├── components/                 # layout/, sections/, contact/, experience/, projects/, animations/, ui/
│   ├── data/                       # Typed content modules (site, about, projects, experience, skills, beyond)
│   ├── lib/                        # Validation schema, Supabase server client, resume check, utils
│   └── types/                      # Shared TypeScript interfaces
├── tests/
│   ├── unit/                       # Vitest contracts (routes, content honesty, contact API, SEO)
│   └── e2e/                        # Playwright smoke tests
└── docs/                           # Design system, direction, architecture, content reference
```

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables & Resume Asset

- `NEXT_PUBLIC_SITE_URL`: Canonical URL (`https://shreyanshtripathi.me`).
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL (`https://zulqxaujhupjbwjcvjml.supabase.co`).
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: Low-privilege Supabase publishable key (`sb_publishable_...`), documented for future client-side use only — the current contact form never calls Supabase from the browser, so this key is not used by `POST /api/contact`.
- `SUPABASE_SECRET_KEY`: Server-only Supabase secret key (`sb_secret_...`) required to activate `POST /api/contact` (never prefix with `NEXT_PUBLIC_` and never commit real values). Legacy `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` remain supported as fallbacks.
- **Database Migrations:** Apply both `supabase/migrations/20261229000001_create_contact_inquiries.sql` and `supabase/migrations/20261229000002_harden_contact_inquiries_rls.sql` on your Supabase project before enabling submissions.
- **Resume PDF:** Place your verified PDF at `public/resume/Shreyansh-Tripathi-Resume.pdf` and rebuild to enable downloads automatically.

## Testing & Quality Commands

| Command                | Purpose                                                  |
| :--------------------- | :------------------------------------------------------- |
| `npm run lint`         | Run ESLint across the repository                         |
| `npm run typecheck`    | Generate Next.js route types and run `tsc --noEmit`      |
| `npm run format:check` | Check Prettier + Tailwind class sorting                  |
| `npm run test:unit`    | Run Vitest unit tests                                    |
| `npm run test:e2e`     | Run Playwright E2E smoke tests against production server |
| `npm run build`        | Build optimized production bundle                        |
| `npm run verify`       | Run lint, typecheck, unit tests, and production build    |

## Vercel Deployment Checklist

1. Authenticate CLI (`vercel login`) or import `Shreyansh-Dev369/ShreyanshTripathi.me` in the Vercel dashboard.
2. Confirm production branch is `main`, framework preset is **Next.js**, build command is `npm run build`.
3. Optionally add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and server-only `SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`) in Vercel Environment Variables.
4. Optionally commit `public/resume/Shreyansh-Tripathi-Resume.pdf` before deploying.
5. Deploy a **preview** first, verify `/`, `/about`, `/experience`, `/contact`, `/projects/*`, `/sitemap.xml`, `/robots.txt`, and `/opengraph-image`.
6. Promote to **production**, then attach custom domain `shreyanshtripathi.me` with HTTPS via Vercel Domains (and update DNS only with authorization).

## Documentation

- [Design Direction](docs/DESIGN_DIRECTION.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Project Architecture](docs/PROJECT_ARCHITECTURE.md)
- [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Content Reference](docs/CONTENT_REFERENCE.md)
- [Git Commit Plan](docs/GIT_COMMIT_PLAN.md)
