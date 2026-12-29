# ShreyanshTripathi.me

Personal developer portfolio and editorial engineering monograph for **Shreyansh Tripathi** — AI/ML Engineer.

> _"I build intelligent systems, machine learning applications and software products that solve real-world problems."_

- **Domain:** [https://shreyanshtripathi.me](https://shreyanshtripathi.me)
- **Repository:** [Shreyansh-Dev369/ShreyanshTripathi.me](https://github.com/Shreyansh-Dev369/ShreyanshTripathi.me)

---

## Status

**Phase 1/6 — Foundation & Design System** completed.  
Next.js App Router, TypeScript strict mode, Tailwind CSS v4 tokens, typography system, testing/CI tooling, Supabase schema draft, and architecture documentation are in place. Full homepage sections, case studies, and the contact backend follow in Prompts 2–6.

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
