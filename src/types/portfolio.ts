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
  | "languages"
  | "ai-ml"
  | "frameworks"
  | "backend"
  | "frontend"
  | "databases"
  | "tools-devops";

export type SkillGroup = {
  key: SkillCategoryKey;
  index: string;
  label: string;
  items: readonly string[];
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
