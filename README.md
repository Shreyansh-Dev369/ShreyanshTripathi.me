# ShreyanshTripathi.me

Personal developer portfolio and editorial engineering monograph for **Shreyansh Tripathi** — AI/ML Engineer.

> _"I build intelligent systems, machine learning applications and software products that solve real-world problems."_

- **Domain:** [https://shreyanshtripathi.me](https://shreyanshtripathi.me)
- **Repository:** [Shreyansh-Dev369/ShreyanshTripathi.me](https://github.com/Shreyansh-Dev369/ShreyanshTripathi.me)

---

## Status

**Phase 5/6 — Complete Portfolio Experience & Contact** completed locally (ready for final audit in Prompt 6).  
All seven homepage sections (`Hero`, `About`, `Selected Work`, `Experience`, `Technical Arsenal`, `Beyond Engineering`, `Contact`), three project case studies, `/experience`, `/contact`, SEO metadata (`sitemap.xml`, `robots.txt`, dynamic OpenGraph image, `Person` JSON-LD), and the honest `/api/contact` backend are implemented.

## Contact Form & Resume Configuration

- **Supabase (`POST /api/contact`):** Run `supabase/migrations/20261229000001_create_contact_inquiries.sql` on your Supabase project (enables RLS with zero public/`anon` policies), then set server-only environment variables `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` and Vercel (never prefix with `NEXT_PUBLIC_`). While unset, the form stays honestly inactive with a `503 NOT_CONFIGURED` API response and directs visitors to email `dev.shreyansh369@gmail.com`.
- **Resume Download:** Place the verified PDF resume at `public/resume/Shreyansh-Tripathi-Resume.pdf`. Until that file exists, the UI renders an honest pending-upload state instead of linking to a 404.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4 (`@theme inline` CSS-first tokens)
- **Typography:** Bricolage Grotesque, IBM Plex Sans, JetBrains Mono, Caveat (`next/font/google`)
- **Motion:** GSAP & Motion (`motion/react`)
- **Icons & Forms:** Lucide React, React Hook Form, Zod
- **Backend / Data:** Supabase PostgreSQL (scoped to `/api/contact` in Prompt 5)
- **Quality:** ESLint, Prettier, Vitest, Playwright, GitHub Actions

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command                | Purpose                                                  |
| :--------------------- | :------------------------------------------------------- |
| `npm run dev`          | Start Next.js development server with Turbopack          |
| `npm run build`        | Production build                                         |
| `npm run lint`         | Run ESLint across the repository                         |
| `npm run typecheck`    | Generate Next.js route types and run `tsc --noEmit`      |
| `npm run format:check` | Check Prettier + Tailwind class sorting                  |
| `npm run test:unit`    | Run Vitest unit tests                                    |
| `npm run test:e2e`     | Run Playwright E2E smoke tests against production server |
| `npm run verify`       | Run lint, typecheck, unit tests, and production build    |

## Documentation

- [Design Direction](docs/DESIGN_DIRECTION.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Project Architecture](docs/PROJECT_ARCHITECTURE.md)
- [Development Roadmap](docs/DEVELOPMENT_ROADMAP.md)
- [Content Reference](docs/CONTENT_REFERENCE.md)
- [Git Commit Plan](docs/GIT_COMMIT_PLAN.md)
