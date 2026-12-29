# Development Roadmap — ShreyanshTripathi.me (6 Prompts)

Total target across all six prompts: **~45 meaningful, natural, passing Git commits** (never manufactured or empty).

|       Prompt        | Phase Focus                                     | Key Deliverables                                                                                                                                                                                                                                                                                                         | Target Commits |
| :-----------------: | :---------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------: |
| **1/6** _(current)_ | **Research, Audit & Foundation**                | Empty repo initialization linked to `Shreyansh-Dev369/ShreyanshTripathi.me`; visual/reference research; Next.js 16 + React 19 + Tailwind v4 + TS setup; fonts & color tokens; Vitest/Playwright/ESLint/Prettier/CI config; Supabase migration draft; all 6 architecture/design docs.                                     |       6        |
|       **2/6**       | **Global Shell, Hero & About**                  | Skip link, sticky editorial `<header>`, mobile nav, custom `<footer/>` base; UI primitives (`Button`, `Tag`, `EditorialRule`, `Annotation`); Homepage Section `01 Hero` (drafting grid, display headline, dossier strip, CTAs) and Section `02 About Me`.                                                                |      ~7–8      |
|       **3/6**       | **Selected Work, Experience, Arsenal & Beyond** | Homepage Section `03 Selected Work` (exact 3 folder-tab dossiers: ShreyanshTripathi.me, AgeIS-X, NBOS), Section `04 Experience` (Metrics Mart dark contrast band), Section `05 Technical Arsenal` (7 hairline-ruled groups), Section `06 Beyond Engineering`, Section `07 Contact` colophon. Typed `src/data/*` modules. |      ~8–9      |
|       **4/6**       | **Case Studies & Motion Choreography**          | `/projects/ageis-x` and `/projects/nbos` full editorial case study pages with architecture diagrams & honest limitations; GSAP ScrollTrigger + `motion/react` choreography primitives with strict `prefers-reduced-motion` compliance; subtle hover/transition polish.                                                   |       ~8       |
|       **5/6**       | **Secondary Routes, Contact Backend & Resume**  | `/about`, `/experience` (Metrics Mart Infoline updated with latest resume PDF), `/contact` (React Hook Form + Zod); `POST /api/contact` wired to Supabase `contact_inquiries` (server-only env); downloadable latest resume PDF placed in `public/resume/`; OpenGraph image, `sitemap.ts`, `robots.ts`.                  |       ~8       |
|       **6/6**       | **QA, Accessibility, Performance & Launch**     | Full Playwright E2E coverage across desktop/tablet/mobile; WCAG contrast, focus & keyboard audit; Lighthouse / Core Web Vitals optimization; dead-code & copy verification against final resume; final README & production deployment checklist for Vercel + custom domain `shreyanshtripathi.me`.                       |      ~7–8      |

---

## Dependency Handoff From Prompt 1 → Prompt 2

Before starting Prompt 2, confirm:

- [ ] `npm run lint`, `npm run typecheck`, `npm run test:unit`, and `npm run build` all pass on `main`.
- [ ] Design tokens in `src/app/globals.css` and fonts in `src/app/layout.tsx` remain the single source of truth — do not invent parallel palettes or load duplicate fonts.
- [ ] Prompt 2 user confirmation/supply of **updated resume PDF** (containing Metrics Mart Infoline dates/bullets) and optional approved portrait photo.
- [ ] Prompt 5 requires Supabase project URL and server-only `SUPABASE_SERVICE_ROLE_KEY` added to `.env.local` and Vercel environment settings.
