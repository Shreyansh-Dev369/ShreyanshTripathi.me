# Git Commit Plan — ShreyanshTripathi.me

Target: **~45 meaningful, human-written commits** across all six prompts on `main` (`https://github.com/Shreyansh-Dev369/ShreyanshTripathi.me`).  
Rules: No empty commits, no broken intermediate commits, no fake history, no force pushes.

---

## Prompt 1/6 — Foundation & Design System (6 commits)

|  #  | Planned Message                                        | Scope                                                                                                                                                                                                       | Status |
| :-: | :----------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----: |
|  1  | `getting the portfolio project started`                | Next.js 16, React 19, TypeScript, PostCSS, `.gitignore`, `.env.example`, `README.md`, `package.json`, `package-lock.json`                                                                                   |  Done  |
|  2  | `setting up the portfolio colors and typography`       | `src/app/globals.css` (Tailwind v4 `@theme inline`, archival ivory & ink palette, acid-lime accent, drafting/ruled surface utilities, motion/focus tokens)                                                  |  Done  |
|  3  | `adding the main fonts and layout foundation`          | `src/app/layout.tsx` (4 Google Fonts via `next/font/google`, metadata), `src/app/page.tsx` (foundation specimen preview), `src/types/portfolio.ts`, `src/lib/utils.ts`, `src/data/site.ts`                  |  Done  |
|  4  | `adding the basic development tools and tests`         | `eslint.config.mjs`, `.prettierrc.json`, `.prettierignore`, `vitest.config.ts`, `playwright.config.ts`, `tests/setup.ts`, `tests/unit/utils.test.ts`, `tests/e2e/smoke.spec.ts`, `.github/workflows/ci.yml` |  Done  |
|  5  | `documenting the design direction`                     | `docs/DESIGN_DIRECTION.md`, `docs/DESIGN_SYSTEM.md`, `docs/CONTENT_REFERENCE.md`                                                                                                                            |  Done  |
|  6  | `documenting the architecture and development roadmap` | `docs/PROJECT_ARCHITECTURE.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/GIT_COMMIT_PLAN.md`, `supabase/migrations/20261229000001_create_contact_inquiries.sql`                                                 |  Done  |

_(Exact commit SHAs are reported in the Prompt 1 completion summary and updated as subsequent prompts progress.)_

---

## Planned Commit Themes (Prompts 2–6)

### Prompt 2/6 — Global Shell, Hero & About (8 commits — Done)

- `adding core ui buttons and editorial marks`
- `updating site navigation data and about copy`
- `building the portfolio navigation`
- `adding the main hero section`
- `working on the about section`
- `adding the page footer and custom favicon`
- `updating tests for the new homepage sections`
- `updating roadmap progress notes`

### Prompt 3/6 — Selected Work & Project Case Studies (9 commits — Done)

- `adding structured data for all three projects`
- `creating bespoke project visuals and diagrams`
- `adding the selected work section`
- `updating navigation and hero links for selected work`
- `building reusable case study layout and navigation`
- `showcasing my portfolio project`
- `building the ageis-x case study`
- `building the nbos case study`
- `updating tests and roadmap for selected work`

### Prompt 4/6 — Case Studies & Motion (~8 commits)

- setting up scroll reveal and motion helpers
- adding subtle section transitions respecting reduced motion
- building the reusable case study layout blocks
- writing the ageis-x case study page
- adding the ageis-x architecture breakdown
- writing the nbos case study page
- adding the nbos module and rag overview
- checking motion smoothness and keyboard focus

### Prompt 5/6 — Secondary Routes & Contact Backend (~8 commits)

- building the extended about page
- building the metrics mart experience page
- adding the contact form validation schema
- adding the supabase contact api route
- building the contact page and feedback states
- adding the resume download link and asset
- adding sitemap, robots, and open graph metadata
- testing contact form edge cases

### Prompt 6/6 — QA, Polish & Launch (~8 commits)

- adding end-to-end checks for core routes
- tightening accessibility labels and contrast checks
- optimizing font loading and image sizes
- cleaning up unused code and formatting
- verifying content details against final resume
- running responsive checks across breakpoints
- updating the readme and deployment guide
- preparing the production launch build
