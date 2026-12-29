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

export type ProjectSlug = "shreyanshtripathi-me" | "ageis-x" | "nbos";

export type ProjectSummary = {
  index: "01" | "02" | "03";
  slug: ProjectSlug;
  title: string;
  subtitle: string;
  year: string;
  status: string;
  summary: string;
  stack: readonly string[];
  repoUrl: string;
  liveUrl?: string;
  caseStudyHref?: string;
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
