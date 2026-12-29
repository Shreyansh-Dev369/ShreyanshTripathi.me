# Content Reference — ShreyanshTripathi.me

> **Honesty & Verification Policy:** No metric, employer date, open-source contribution, research paper, qualification, or feature may be published unless verified by the user's resume or inspected source repository. Items needing confirmation are explicitly marked **`[VERIFY]`** or **`[NEEDS UPDATED RESUME]`**.

---

## 1. Sources Inspected (Prompt 1)

1. **Prompt 1/6 Brief** (current conversation)
2. **GitHub Profile:** `https://github.com/Shreyansh-Dev369` (19 public repos)
3. **Existing Portfolio Repo:** `https://github.com/Shreyansh-Dev369/Shreyansh-Portfolio` (pushed `2026-09-09`, Vite + React + TS)
4. **Resume PDF Found Inside Legacy Portfolio:** `Shreyansh-Portfolio/public/myresume.pdf` _(1 page — appears older than Dec 2026; **no resume was uploaded directly in this conversation**)_
5. **AgeIS-X Repo:** `https://github.com/Shreyansh-Dev369/AgeIS-X` (pushed `2026-10-29`, live `https://ageis-x.vercel.app/`)
6. **NBOS Repo:** `https://github.com/Shreyansh-Dev369/NBOS` (pushed `2026-12-25`, live `https://nbos-henna.vercel.app`)
7. **GitHub Profile README Repo:** `https://github.com/Shreyansh-Dev369/Shreyansh-Readme` (pushed `2026-12-28`)

---

## 2. Core Identity & Contact

| Field                 | Value                                                                                                                | Source / Status                                                                                                                       |
| :-------------------- | :------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| Full Name             | Shreyansh Tripathi                                                                                                   | Verified (Prompt, GitHub, PDF)                                                                                                        |
| Primary Identity      | AI/ML Engineer                                                                                                       | Verified (Prompt, PDF header)                                                                                                         |
| Supporting Identities | Software Engineer, Full-Stack Developer, AI Product Builder                                                          | Prompt                                                                                                                                |
| Positioning Line      | _"I build intelligent systems, machine learning applications and software products that solve real-world problems."_ | Prompt                                                                                                                                |
| Location              | Mumbai, India                                                                                                        | Verified (`myresume.pdf`)                                                                                                             |
| Email                 | `dev.shreyansh369@gmail.com`                                                                                         | Verified (Git config, PDF, Portfolio README)                                                                                          |
| GitHub                | `https://github.com/Shreyansh-Dev369`                                                                                | Verified                                                                                                                              |
| LinkedIn              | `https://www.linkedin.com/in/shreyansh369`                                                                           | Verified (PDF handle `shreyansh369`, README URL)                                                                                      |
| Domain                | `https://shreyanshtripathi.me`                                                                                       | Prompt (legacy site: `https://shreyansh-dev.vercel.app/`)                                                                             |
| Phone                 | `9156483369`                                                                                                         | `[VERIFY]` Found in `myresume.pdf` — confirm whether to publish publicly or omit for privacy.                                         |
| Resume PDF            | Not yet placed in `public/resume/`                                                                                   | `[NEEDS UPDATED RESUME]` Legacy PDF in `Shreyansh-Portfolio` appears outdated; omitted intentionally until user supplies current PDF. |

---

## 3. Education

- **Institution:** Shankar Narayan College, University of Mumbai — Mumbai, India
- **Degree:** Bachelor of Science in Computer Science (`B.Sc. Computer Science`)
- **Dates:** May 2024 – Expected April 2027 _(verified in `myresume.pdf`)_
- **CGPA:** `7.5` _(verified in `myresume.pdf`)_ — `[VERIFY]` confirm whether updated after latest semester.

---

## 4. Selected Work (EXACTLY THREE PROJECTS)

> Do **not** add PropIntel AI or other repositories to the homepage Selected Work section.

### Project 01 — `ShreyanshTripathi.me`

- **Role:** Personal Developer Portfolio & Editorial Engineering Monograph
- **Repository:** `https://github.com/Shreyansh-Dev369/ShreyanshTripathi.me` _(created `2026-12-29`)_
- **Live URL:** `https://shreyanshtripathi.me` _(target domain; not yet deployed)_
- **Verified Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP, Motion, Lucide React, React Hook Form, Zod, Supabase PostgreSQL, Vitest, Playwright, GitHub Actions, Vercel.
- **Note:** Distinct from legacy `Shreyansh-Portfolio` (Vite/React, Dec 2025 – Jan 2026). Do not conflate legacy dates with this rebuild.

### Project 02 — `AgeIS-X`

- **Subtitle:** AI-Assisted Cybersecurity & Phishing Detection Platform
- **Repository:** `https://github.com/Shreyansh-Dev369/AgeIS-X`
- **Live URL:** `https://ageis-x.vercel.app/`
- **Resume Dates:** `Jan 2026 – Present` (`myresume.pdf`; GitHub repo last pushed `2026-10-29`)
- **Verified Capabilities & Details:**
  - Real-time URL phishing risk scoring and classification (Safe / Suspicious / Phishing).
  - TF-IDF vectorization & feature engineering with Logistic Regression; resume notes benchmarking LSTM/BiLSTM vs. Logistic Regression for accuracy and latency.
  - FastAPI inference service (`scikit-learn`, `scipy`, `numpy`, `tldextract`, `pydantic`, `httpx`), JWT auth, Redis rate limiting, PostgreSQL persistence, Next.js App Router dashboard, and Chrome extension (`myresume.pdf` + `AgeIS-X` repo).
- **Flagged Notes:** Do **not** quote percentage accuracy or latency numbers until verified directly from `validation_results.json` or the user's updated resume (`[VERIFY]` before Prompt 4 case study). Note that `AgeIS-X` repo README says "educational and portfolio purposes" and lists "real phishing dataset integration" as future work while containing forensic validation scripts — inspect `validation_results.json` in Prompt 4 before writing factual metrics.

### Project 03 — `NBOS`

- **Subtitle:** AI-Powered Modular Business Operating System _(Narayana Business Operating Systems)_
- **Repository:** `https://github.com/Shreyansh-Dev369/NBOS` (last pushed `2026-12-25`)
- **Live URL:** `https://nbos-henna.vercel.app`
- **Version in README:** `1.0.0-phase3`
- **Verified Implemented Scope (from `NBOS/README.md`):**
  - Multi-tenant identity & sessions (Argon2id hashing, signed short-lived JWTs, SHA-256 rotating refresh tokens, HttpOnly cookies, CSRF guard, sliding-window rate limiting).
  - Server-enforced tenant isolation (`get_tenant_context`, `TenantScopedRepository`), immutable audit logs, granular RBAC & module registry.
  - Five business modules: Shared Task Management, ERP Core, CRM (6-stage pipeline + transactional lead conversion), Finance (`Decimal(14,2)` ledger, invoices, PDF/CSV export), Project Management (object-level RBAC).
  - AI Business Intelligence Layer: provider-independent Gemini / OpenAI / fail-closed adapters, permission-aware RAG pipeline (`.pdf`, `.docx`, `.md`, `.txt` + PostgreSQL `pgvector`), SSE streaming assistant with read-only tools & prompt-injection boundaries, approval-gated AI action workflow (SHA-256 payload binding, 24h expiry, replay guard), tenant usage telemetry.
  - Stack: Python (`>=3.12`), FastAPI, Alembic, PostgreSQL 16 + `pgvector`, Docker Compose, Next.js `16.5`, React `19.3`, TypeScript strict, Tailwind CSS v4, GitHub Actions CI, Vitest, Playwright.
- **Explicitly Not Implemented Yet (be honest in Prompt 4 case study):** Trained/validated ML forecasting models, live external OAuth/SMTP/MCP syncs, OCR for scanned PDFs, statutory tax/WMS accounting.
- **Dates:** `[VERIFY]` Not present in legacy `myresume.pdf`; repo pushed `2026-12-25`. Confirm start date with user.

---

## 5. Experience (NOT a 4th Featured Project)

### Metrics Mart Infoline

- **Role:** Software Development Engineer Intern — AI/ML & Full-Stack Development _(per Prompt 1)_
- **Dates:** **`[NEEDS UPDATED RESUME]`** (do not invent dates)
- **Responsibilities, Architecture, Stack & Outcomes:** **`[NEEDS UPDATED RESUME]`** — absent from legacy `Shreyansh-Portfolio/public/myresume.pdf` (Sept 2026). Must be populated from user's latest resume PDF before publishing in Prompt 3 / Prompt 5.

---

## 6. Technical Arsenal (7 Required Categories)

> Compiled strictly from `myresume.pdf`, GitHub profile bio, and inspected `AgeIS-X` / `NBOS` / `Shreyansh-Portfolio` repos. Items appearing **only** in the stylized `Shreyansh-Readme` profile are flagged separately and excluded until verified.

| Category                     | Verified Technologies                                                                                                                 |
| :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| **Programming Languages**    | Python, TypeScript, SQL, C++ _(JavaScript implicitly used in web tooling; Java intentionally omitted — see discrepancies below)_      |
| **AI & Machine Learning**    | Scikit-learn, XGBoost, Pandas, NumPy, SciPy, NLP, TF-IDF, PyTorch _(GitHub bio)_, RAG _(GitHub bio + NBOS)_, pgvector _(NBOS)_        |
| **Frameworks & Libraries**   | FastAPI, Next.js, React, Tailwind CSS, Django REST Framework, Flask, Pydantic, Alembic, GSAP, Motion (Framer Motion), shadcn/ui       |
| **Backend Development**      | REST APIs, JWT Authentication, Argon2id / Session Security, RBAC & Multi-Tenant Architecture, Server-Sent Events (SSE), Rate Limiting |
| **Frontend Development**     | Next.js App Router, React 19, TypeScript, Tailwind CSS v4, React Hook Form, Zod, Responsive & Accessible UI                           |
| **Databases**                | PostgreSQL (`pgvector`), Redis, MongoDB, Supabase                                                                                     |
| **Developer Tools & DevOps** | Git, GitHub, GitHub Actions, Docker, Docker Compose, CI/CD, Kubernetes, Vercel, Vitest, Playwright, ESLint, Prettier                  |

---

## 7. Beyond Engineering

- Active public builder on GitHub (`Shreyansh-Dev369`) spanning AI/ML applications, speech/vision/tabular ML experiments (`CodeAlpha_*` repos), and full-stack product architecture.
- Continuous learning direction documented across profile/bio: AI/ML engineering, Generative AI / RAG systems, Data Structures & Algorithms, and open-source software craft.
- **Zero fabricated claims:** Do **not** list external open-source PRs, research publications, hackathon wins, or speaking engagements unless explicitly provided and verified by the user.

---

## 8. Discrepancies & Flags To Resolve Before Launch

1. **Missing uploaded resume PDF:** Prompt references "the uploaded resume," but only 5 visual design reference images were attached. Legacy `Shreyansh-Portfolio/public/myresume.pdf` was located and inspected for baseline facts only.
2. **Metrics Mart Infoline missing from legacy PDF:** Start/end dates, responsibilities, tech stack, and achievements are required from the user's current resume.
3. **`Shreyansh-Readme` vs. `myresume.pdf` mismatch:** `Shreyansh-Readme` (pushed `2026-12-28`) displays _"Java Full Stack Developer"_, Spring Boot, MySQL, GraphQL, AWS, Figma, Zapier — **none** of which appear in `myresume.pdf` (which lists Python, TypeScript, SQL, C++ and AI/ML Engineer). Excluded from core Arsenal until confirmed.
4. **PropIntel AI in legacy PDF vs. NBOS in prompt:** Legacy PDF lists `PropIntel AI` (`Jul 2026 - Present`). Prompt specifies **NBOS** as Project 03 and explicitly forbids adding extra projects to Selected Work. Honored.
5. **Summary wording:** Legacy PDF summary says _"Aspiring AI/ML Engineer"_, header says _"AI/ML Engineer"_. Using _"AI/ML Engineer"_ per Prompt 1 primary identity.
6. **Personal phone number:** `9156483369` appears in `myresume.pdf` — confirm whether to omit it from the public website for privacy.
7. **AgeIS-X metrics:** Pull only empirically verified metrics from `validation_results.json` or the updated resume during Prompt 4.
8. **NBOS start date & team/solo scope:** Confirm dates and whether solo or team-built for accurate copy in Prompt 3–4.
