export type RouteItem = {
  href: string;
  label: string;
  description: string;
};

export type SectionStatus = "live" | "upcoming";

export type SectionSpec = {
  index: string;
  id: string;
  label: string;
  navLabel: string;
  status: SectionStatus;
  targetPrompt: string;
};

export type ProjectSlug = "shreyanstripathi" | "ageis-x" | "nbos";

export type ImplementationStatus = "implemented" | "partial" | "planned";

export type ProjectTheme = "editorial" | "cyber" | "modular";

export type ProjectSummary = {
  index: "01" | "02" | "03";
  slug: ProjectSlug;
  href: `/projects/${ProjectSlug}`;
  title: string;
  fullName: string;
  category: string;
  role: string;
  year: string;
  statusLabel: string;
  theme: ProjectTheme;
  shortDescription: string;
  stack: readonly string[];
  repoUrl: string;
  liveUrl?: string;
};

export type CaseStudySection = {
  id: string;
  index: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  callout?: {
    label: string;
    body: string;
  };
};

export type StatusMatrixItem = {
  name: string;
  scope: string;
  status: ImplementationStatus;
  note: string;
};

export type MetricFact = {
  label: string;
  value: string;
  context: string;
};

export type ProjectCaseStudy = ProjectSummary & {
  overview: string;
  repoStatusNote: string;
  highlights: readonly MetricFact[];
  sections: readonly CaseStudySection[];
  statusMatrixTitle: string;
  statusMatrix: readonly StatusMatrixItem[];
  limitations: readonly string[];
};

export type SkillCategoryKey =
  "ai-ml" | "languages" | "backend" | "frontend" | "databases-infra";

export type ProficiencyLabel = "Intermediate" | "Beginner / Basic";

export type SkillItem = {
  name: string;
  context: string;
  proficiency?: ProficiencyLabel;
  note?: string;
};

export type SkillGroup = {
  key: SkillCategoryKey;
  index: string;
  label: string;
  shortLabel: string;
  summary: string;
  layout: "ledger" | "proficiency";
  items: readonly SkillItem[];
};

export type ExperienceTimelinePhase = {
  index: string;
  period: string;
  title: string;
  focus: string;
  details: string;
};

export type ExperienceSystemWork = {
  index: string;
  area: string;
  summary: string;
  individualContribution: string;
  teamContext: string;
  tools: readonly string[];
};

export type ExperienceToolGroup = {
  label: string;
  tools: readonly string[];
};

export type ExperienceChallenge = {
  index: string;
  title: string;
  challenge: string;
  approach: string;
};

export type ExperienceResponsibility = {
  label: string;
  scope: "Individual" | "Collaborative";
  description: string;
};

export type ExperienceEntry = {
  id: string;
  company: string;
  location: string;
  position: string;
  shortPosition: string;
  duration: string;
  durationCompact: string;
  type: string;
  attributionNote: string;
  intro: string;
  companyContext: readonly string[];
  timelineNote: string;
  timeline: readonly ExperienceTimelinePhase[];
  responsibilities: readonly ExperienceResponsibility[];
  systems: readonly ExperienceSystemWork[];
  toolGroups: readonly ExperienceToolGroup[];
  featuredTools: readonly string[];
  challenges: readonly ExperienceChallenge[];
  takeaways: readonly string[];
};

export type BeyondThemeItem = {
  title: string;
  detail: string;
};

export type BeyondContent = {
  introLead: string;
  introNote: string;
  marginNote: string;
  openSource: {
    index: string;
    label: string;
    headline: string;
    paragraphs: readonly string[];
    focusTracks: readonly BeyondThemeItem[];
    honestyNote: string;
  };
  researchLearning: {
    index: string;
    label: string;
    headline: string;
    summary: string;
    topics: readonly BeyondThemeItem[];
  };
  mindset: {
    index: string;
    label: string;
    headline: string;
    principles: readonly BeyondThemeItem[];
  };
};

export type SiteConfig = {
  name: string;
  domain: string;
  url: string;
  role: string;
  supportingRoles: readonly string[];
  positioning: string;
  location: string;
  email: string;
  links: {
    github: string;
    linkedin: string;
    legacyPortfolio: string;
  };
};
