import type { BeyondContent } from "@/types/portfolio";

/**
 * Reflective themes beyond feature building.
 * Zero fabricated PRs, publications, awards, certifications, or papers.
 */
export const beyondContent: BeyondContent = {
  introLead:
    "Shipping software is only part of growing as an engineer. Outside project deadlines, I spend time reading how mature codebases work, sharpening core fundamentals, and thinking carefully about how intelligent systems stay dependable.",
  introNote:
    "Field notes on what I am genuinely studying, practicing, and working toward outside project deadlines.",
  marginNote: "steady learning beats loud claims",
  openSource: {
    index: "01",
    label: "Open Source",
    headline: "Learning the craft inside established ecosystems",
    paragraphs: [
      "I am interested in contributing meaningfully to established open-source projects, particularly across the Python and AI/ML ecosystem where clear code, documentation, and reproducibility matter to real users.",
      "A specific direction I am currently exploring is the PyTorch ecosystem and PyTorch Ignite — reading codebase structure, tracing training and evaluation abstractions, and understanding how contributors approach issues, tests, and pull requests.",
    ],
    focusTracks: [
      {
        title: "Python & AI/ML ecosystem",
        detail: "Reading library design, typing conventions, and contributor workflows.",
      },
      {
        title: "PyTorch & PyTorch Ignite direction",
        detail:
          "Studying Ignite concepts and issue workflows as a focused area for future contribution.",
      },
    ],
    honestyNote:
      "Current status: exploring and preparing to contribute — no merged PRs or accepted contributions are claimed yet.",
  },
  researchLearning: {
    index: "02",
    label: "Research & Learning",
    headline: "Strengthening fundamentals behind applied AI",
    summary:
      "Rather than chasing every new model release, I focus on the concepts that hold up across tools and architectures.",
    topics: [
      {
        title: "Machine learning fundamentals",
        detail:
          "Understanding assumptions, bias–variance tradeoffs, and why simple baselines remain essential.",
      },
      {
        title: "Model evaluation & experimentation",
        detail:
          "Designing leak-free splits, reading error modes closely, and treating offline metrics with healthy skepticism.",
      },
      {
        title: "AI/ML research reading",
        detail:
          "Following papers and technical write-ups selectively to understand mechanisms rather than headlines.",
      },
      {
        title: "Scalable backend systems",
        detail:
          "API design, relational data modeling, clear boundaries, and predictable failure handling under load.",
      },
      {
        title: "Reliable intelligent applications",
        detail:
          "Connecting ML and RAG components with validation, grounding, observability, and human oversight.",
      },
    ],
  },
  mindset: {
    index: "03",
    label: "Engineering Mindset",
    headline: "Habits I try to bring to every repository",
    principles: [
      {
        title: "Understand problems before implementation",
        detail:
          "Spend time mapping constraints and edge cases before choosing frameworks or writing abstractions.",
      },
      {
        title: "Write maintainable code",
        detail:
          "Favor clear naming, narrow functions, and honest types so future teammates can read and change code safely.",
      },
      {
        title: "Build systems that can scale",
        detail:
          "Start simple, keep module boundaries clean, and avoid decisions that paint the architecture into a corner.",
      },
      {
        title: "Learn through practical engineering",
        detail:
          "Test concepts inside real applications, debugging issues end to end rather than stopping at tutorials.",
      },
      {
        title: "Improve through experimentation and feedback",
        detail:
          "Measure behavior, welcome code review, revise weak assumptions, and iterate with clarity.",
      },
    ],
  },
};
