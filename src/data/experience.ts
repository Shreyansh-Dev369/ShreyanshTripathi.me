import type { ExperienceEntry } from "@/types/portfolio";

/**
 * Verified internship details for Metrics Mart Infoline (July 2026 – October 2026).
 * Strictly omits unverified metrics, team size, customer counts, and traffic figures.
 */
export const metricsMartExperience: ExperienceEntry = {
  id: "metrics-mart-infoline",
  company: "Metrics Mart Infoline",
  location: "Mumbai, India",
  position: "Software Development Engineer Intern – AI/ML & Full-Stack Development",
  shortPosition: "SDE Intern — AI/ML & Full-Stack",
  duration: "July 2026 – October 2026",
  durationCompact: "Jul – Oct 2026",
  type: "Internship",
  attributionNote:
    "All entries below distinguish individual internship contributions from broader team-maintained systems. No customer counts, revenue outcomes, traffic figures, or percentage improvements are claimed.",
  intro:
    "Worked across web applications, internal ERP/CRM software, RAG-based chatbot work, backend development, hosting operations, and development workflow improvements during a four-month internship in Mumbai.",
  companyContext: [
    "At Metrics Mart Infoline, my internship spanned day-to-day software delivery rather than isolated prototypes. I worked alongside the team on existing business applications, customer-facing websites, internal operational systems, and AI-assisted tooling.",
    "The role bridged application code and practical deployment work — moving between feature development, backend logic, relational database administration, shared hosting management, and cleaner release habits.",
  ],
  timelineNote:
    "Represents the progression of focus areas across the July–October 2026 internship window rather than fixed milestone dates.",
  timeline: [
    {
      index: "01",
      period: "July 2026",
      title: "Onboarding & Codebase Orientation",
      focus: "Existing web apps, ERP/CRM modules & hosting setup",
      details:
        "Got familiar with active repositories, deployment setup on GoDaddy/cPanel, database structure in phpMyAdmin and MySQL, and how internal business tools fit together.",
    },
    {
      index: "02",
      period: "Jul – Aug 2026",
      title: "ERP/CRM & Web Application Work",
      focus: "Feature updates, maintenance & responsive interfaces",
      details:
        "Contributed targeted improvements and fixes across ERP/CRM workflows and business websites while keeping changes compatible with existing team code.",
    },
    {
      index: "03",
      period: "Aug – Sep 2026",
      title: "Backend, Chatbots & RAG-Based Agents",
      focus: "Application logic, retrieval flows & API integration",
      details:
        "Worked on backend endpoints and AI-assisted chatbot/RAG workflows aimed at grounding responses in structured and business-relevant context.",
    },
    {
      index: "04",
      period: "Sep – Oct 2026",
      title: "Deployment, MySQL Ops & Workflow Improvements",
      focus: "cPanel hosting, CI/CD checks & cleaner handoffs",
      details:
        "Handled routine website deployments and database updates via cPanel and phpMyAdmin, and contributed to more repeatable CI/CD and development workflow steps.",
    },
  ],
  responsibilities: [
    {
      label: "ERP/CRM feature work & maintenance",
      scope: "Collaborative",
      description:
        "Contributed improvements, bug fixes, and workflow updates inside existing ERP/CRM systems used to support day-to-day operations.",
    },
    {
      label: "Business websites & web applications",
      scope: "Individual",
      description:
        "Built and updated responsive frontend views, content pages, and web application components aligned with business requirements.",
    },
    {
      label: "Chatbots & RAG-based agent prototypes",
      scope: "Collaborative",
      description:
        "Assisted in building and refining chatbot and retrieval-augmented generation (RAG) flows connecting user queries with curated reference context.",
    },
    {
      label: "Backend & application development",
      scope: "Individual",
      description:
        "Implemented backend routes, data-handling logic, and database-connected application functionality to support web and internal workflows.",
    },
    {
      label: "Hosting, deployment & MySQL management",
      scope: "Individual",
      description:
        "Managed routine deployments, site configuration, and relational database administration using GoDaddy, cPanel, phpMyAdmin, and MySQL.",
    },
    {
      label: "CI/CD & development workflow hygiene",
      scope: "Collaborative",
      description:
        "Helped introduce clearer version-control habits, check routines, and repeatable deployment workflows to reduce manual friction across updates.",
    },
  ],
  systems: [
    {
      index: "01",
      area: "ERP & CRM Systems",
      summary:
        "Internal operational software covering structured business records, customer tracking, and workflow management.",
      individualContribution:
        "Implemented assigned enhancements, form/view updates, and issue fixes while respecting existing data models and business logic.",
      teamContext:
        "Existing multi-module codebase owned and maintained collectively by the Metrics Mart Infoline team.",
      tools: ["Full-Stack Web", "REST APIs", "MySQL", "Git"],
    },
    {
      index: "02",
      area: "Business Websites & Web Applications",
      summary:
        "Public-facing company websites and interactive web application flows designed for clarity and maintainability.",
      individualContribution:
        "Developed and refined page layouts, reusable UI sections, navigation updates, and responsive fixes across desktop and mobile viewports.",
      teamContext:
        "Requirements, brand direction, and content approvals came from the wider team.",
      tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      index: "03",
      area: "Chatbots & RAG-Based Agents",
      summary:
        "AI-assisted conversational workflows using retrieval-augmented generation so responses stay tied to relevant reference data.",
      individualContribution:
        "Worked on retrieval wiring, prompt/context structuring, backend integration, and iterative testing of response quality and edge cases.",
      teamContext:
        "Scoped collaboratively around internal exploration and product use cases rather than autonomous production decision-making.",
      tools: ["Python", "RAG Pipelines", "REST APIs", "FastAPI"],
    },
    {
      index: "04",
      area: "Backend & Application Services",
      summary:
        "Server-side application logic handling request validation, data flows, and integration between web clients and databases.",
      individualContribution:
        "Wrote modular backend endpoints and application handlers with attention to predictable input/output contracts and database safety.",
      teamContext:
        "Built alongside shared application conventions and review feedback from teammates.",
      tools: ["Python", "FastAPI", "SQL", "REST APIs"],
    },
    {
      index: "05",
      area: "Deployment & Hosting Operations",
      summary:
        "Live website management and relational database maintenance on traditional shared-hosting infrastructure.",
      individualContribution:
        "Performed site uploads, configuration updates, MySQL table/schema inspections, and routine maintenance through GoDaddy, cPanel, and phpMyAdmin.",
      teamContext:
        "Coordinated releases carefully against live company websites owned by the organization.",
      tools: ["GoDaddy", "cPanel", "phpMyAdmin", "MySQL"],
    },
    {
      index: "06",
      area: "CI/CD & Development Workflow",
      summary:
        "Engineering workflow improvements focused on consistency between local development, source control, and deployment.",
      individualContribution:
        "Contributed repository hygiene, check automation steps, and clearer documentation around build and release routines.",
      teamContext:
        "Adopted progressively with team alignment while respecting existing GoDaddy/cPanel hosting constraints.",
      tools: ["Git", "GitHub Actions", "CI/CD", "Deployment"],
    },
  ],
  toolGroups: [
    {
      label: "Hosting & Database Ops",
      tools: ["GoDaddy", "cPanel", "phpMyAdmin", "MySQL", "SQL"],
    },
    {
      label: "Backend & AI Workflows",
      tools: ["Python", "FastAPI", "REST APIs", "RAG-Based Agents", "Chatbots"],
    },
    {
      label: "Web & Application Layer",
      tools: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
      label: "Workflow & Delivery",
      tools: ["Git", "CI/CD", "GitHub Actions", "Deployment & Hosting"],
    },
  ],
  featuredTools: [
    "GoDaddy",
    "cPanel",
    "phpMyAdmin",
    "MySQL",
    "ERP / CRM",
    "RAG Agents",
    "Python",
    "FastAPI",
    "Git & CI/CD",
  ],
  challenges: [
    {
      index: "01",
      title: "Updating existing ERP/CRM logic without side effects",
      challenge:
        "Operational software carries interconnected records and assumptions. Small edits in one screen or query can quietly alter behavior elsewhere.",
      approach:
        "Read surrounding code paths and MySQL schemas before editing, kept diffs narrow and focused, and verified affected flows carefully prior to handoff.",
    },
    {
      index: "02",
      title: "Working cleanly within traditional shared-hosting workflows",
      challenge:
        "Managing websites on GoDaddy and cPanel with phpMyAdmin differs significantly from container-based cloud deploys, making careless manual updates risky.",
      approach:
        "Checked file placement, environment configuration, and database edits step by step, verified database state in phpMyAdmin before applying changes, and kept source control aligned with deployed artifacts.",
    },
    {
      index: "03",
      title: "Keeping chatbot & RAG responses grounded and useful",
      challenge:
        "Conversational agents lose value quickly when retrieval pulls noisy context or when responses drift beyond what the supplied material supports.",
      approach:
        "Focused on clean context assembly, tighter retrieval boundaries, and testing unclear or out-of-scope prompts instead of assuming happy-path answers were enough.",
    },
    {
      index: "04",
      title: "Making day-to-day releases more repeatable",
      challenge:
        "Ad-hoc local testing and manual deployment steps slow down iteration and leave room for avoidable inconsistencies across updates.",
      approach:
        "Structured changes through Git history, introduced practical pre-deployment checks where hosting allowed, and documented steps so handoffs stayed predictable.",
    },
  ],
  takeaways: [
    "Real engineering happens inside existing systems: reading carefully and respecting what already works matters as much as writing new code.",
    "Understanding deployment and database operations firsthand — even on GoDaddy, cPanel, and phpMyAdmin — makes backend decisions noticeably more practical.",
    "AI features such as RAG-based agents depend on boring fundamentals: clean context, reliable backend wiring, and honest handling of uncertain inputs.",
    "Small, disciplined workflow and CI/CD improvements compound into calmer releases for everyone touching the repository.",
  ],
};
