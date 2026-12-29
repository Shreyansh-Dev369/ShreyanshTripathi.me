import type { SkillGroup } from "@/types/portfolio";

/**
 * Five-category Technical Arsenal aligned to Prompt 4 requirements.
 * Proficiency is qualitative only (no fabricated percentages or progress scores).
 */
export const skillGroups: readonly SkillGroup[] = [
  {
    key: "ai-ml",
    index: "01",
    label: "AI & Machine Learning",
    shortLabel: "AI & ML",
    summary:
      "Classical machine learning pipelines, tabular modeling, computer vision, and transformer experimentation — grounded in proper evaluation rather than leaderboard claims.",
    layout: "ledger",
    items: [
      { name: "Scikit-learn", context: "Pipelines, baselines & eval" },
      { name: "NumPy", context: "Vectorized math & arrays" },
      { name: "Pandas", context: "Data wrangling & profiling" },
      { name: "Hugging Face Transformers", context: "NLP exploration & tooling" },
      { name: "OpenCV", context: "Image preprocessing (InkVision)" },
      { name: "XGBoost", context: "Gradient-boosted tabular ML" },
      { name: "LightGBM", context: "Tree-based modeling & learning" },
      { name: "Machine Learning Algorithms", context: "Linear, trees, ensembles" },
      { name: "Feature Engineering", context: "TF-IDF, URL & domain signals" },
      { name: "Model Evaluation", context: "Grouped splits & ROC-AUC" },
    ],
  },
  {
    key: "languages",
    index: "02",
    label: "Programming Languages",
    shortLabel: "Languages",
    summary:
      "Primary day-to-day language alongside foundational systems programming practice. Stated honestly with qualitative depth labels rather than numerical scores.",
    layout: "proficiency",
    items: [
      {
        name: "Python",
        proficiency: "Intermediate",
        context: "Primary language for ML, FastAPI services, scripts & RAG pipelines",
        note: "Used across AgeIS-X, NBOS, CodeAlpha projects & internship work",
      },
      {
        name: "C++",
        proficiency: "Beginner / Basic",
        context: "Foundational syntax, problem solving & data-structure practice",
        note: "Coursework and algorithmic fundamentals — not claimed for production",
      },
    ],
  },
  {
    key: "backend",
    index: "03",
    label: "Backend Development",
    shortLabel: "Backend",
    summary:
      "Typed API design, modular Python architecture, async request handling, and relational data access powering intelligent applications.",
    layout: "ledger",
    items: [
      { name: "FastAPI", context: "AgeIS-X & NBOS API layers" },
      { name: "REST APIs", context: "Typed contracts & validation" },
      { name: "Python OOP", context: "Repositories & service boundaries" },
      { name: "Asynchronous Programming", context: "Async I/O & SSE endpoints" },
      { name: "Database Integration", context: "SQLAlchemy, Alembic & SQL" },
    ],
  },
  {
    key: "frontend",
    index: "04",
    label: "Frontend Development",
    shortLabel: "Frontend",
    summary:
      "Component-driven web interfaces using React, Next.js App Router, strict TypeScript, and disciplined responsive styling.",
    layout: "ledger",
    items: [
      { name: "Next.js", context: "App Router & Server Components" },
      { name: "React", context: "Composable UI architecture" },
      { name: "TypeScript", context: "Strict static typing" },
      { name: "JavaScript", context: "Web platform fundamentals" },
      { name: "Tailwind CSS", context: "Token-driven layout systems" },
    ],
  },
  {
    key: "databases-infra",
    index: "05",
    label: "Databases & Infrastructure",
    shortLabel: "Data & Infra",
    summary:
      "Relational persistence verified across PostgreSQL and MySQL, containerization with Docker, automated checks, and both cloud and shared-hosting deployments.",
    layout: "ledger",
    items: [
      { name: "SQL", context: "Schema design & querying" },
      { name: "MySQL", context: "Metrics Mart · phpMyAdmin" },
      { name: "PostgreSQL", context: "NBOS (pgvector) · AgeIS-X · Supabase" },
      { name: "Docker", context: "Compose stacks & reproducible dev" },
      { name: "Git", context: "Branching, reviews & hygiene" },
      { name: "GitHub Actions", context: "Lint, test & build workflows" },
      { name: "CI/CD", context: "Automated quality gates" },
      { name: "Vercel", context: "Next.js previews & hosting" },
      { name: "Deployment and Hosting", context: "GoDaddy, cPanel & cloud apps" },
    ],
  },
];

export const totalSkillCount = skillGroups.reduce(
  (sum, group) => sum + group.items.length,
  0,
);
