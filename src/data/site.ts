import type { RouteItem, SectionSpec, SiteConfig } from "@/types/portfolio";

export const siteConfig: SiteConfig = {
  name: "Shreyansh Tripathi",
  domain: "shreyanshtripathi.me",
  url: "https://shreyanshtripathi.me",
  role: "AI/ML Engineer",
  supportingRoles: ["Software Engineer", "Full-Stack Developer", "AI Product Builder"],
  positioning:
    "I build intelligent systems, machine learning applications and software products that solve real-world problems.",
  location: "Mumbai, India",
  email: "dev.shreyansh369@gmail.com",
  links: {
    github: "https://github.com/Shreyansh-Dev369",
    linkedin: "https://www.linkedin.com/in/shreyansh369",
    legacyPortfolio: "https://shreyansh-dev.vercel.app/",
  },
};

export const homepageSections: readonly SectionSpec[] = [
  {
    index: "01",
    id: "hero",
    label: "Hero",
    navLabel: "Index",
    status: "live",
    targetPrompt: "Prompt 2",
  },
  {
    index: "02",
    id: "about",
    label: "About Me",
    navLabel: "About",
    status: "live",
    targetPrompt: "Prompt 2",
  },
  {
    index: "03",
    id: "work",
    label: "Selected Work (3 Projects)",
    navLabel: "Work",
    status: "live",
    targetPrompt: "Prompt 3",
  },
  {
    index: "04",
    id: "experience",
    label: "Experience — Metrics Mart Infoline",
    navLabel: "Experience",
    status: "upcoming",
    targetPrompt: "Prompt 3",
  },
  {
    index: "05",
    id: "arsenal",
    label: "Technical Arsenal",
    navLabel: "Arsenal",
    status: "upcoming",
    targetPrompt: "Prompt 3",
  },
  {
    index: "06",
    id: "beyond",
    label: "Beyond Engineering",
    navLabel: "Beyond",
    status: "upcoming",
    targetPrompt: "Prompt 3",
  },
  {
    index: "07",
    id: "contact",
    label: "Contact",
    navLabel: "Contact",
    status: "upcoming",
    targetPrompt: "Prompt 3",
  },
];

export const plannedRoutes: readonly RouteItem[] = [
  { href: "/", label: "Homepage", description: "All seven editorial sections" },
  { href: "/about", label: "About", description: "Extended bio and philosophy" },
  {
    href: "/projects/shreyanstripathi",
    label: "Portfolio Case Study",
    description: "Editorial monograph & architecture",
  },
  {
    href: "/projects/ageis-x",
    label: "AgeIS-X Case Study",
    description: "AI phishing detection platform",
  },
  {
    href: "/projects/nbos",
    label: "NBOS Case Study",
    description: "Modular AI business OS",
  },
  {
    href: "/experience",
    label: "Experience",
    description: "Metrics Mart Infoline case study",
  },
  {
    href: "/contact",
    label: "Contact",
    description: "Validated form & direct channels",
  },
];
