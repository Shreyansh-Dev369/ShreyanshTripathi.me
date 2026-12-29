import { describe, expect, it } from "vitest";
import { cn, formatIndex, isSafeExternalUrl } from "@/lib/utils";
import { homepageSections, plannedRoutes } from "@/data/site";
import { aboutSnapshot, engineeringPrinciples, heroDossierRows } from "@/data/about";
import { getAdjacentProjects, getProjectBySlug, projects } from "@/data/projects";
import { metricsMartExperience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { beyondContent } from "@/data/beyond";

describe("utils", () => {
  it("merges Tailwind classes cleanly", () => {
    expect(cn("px-4 py-2", "px-8")).toBe("py-2 px-8");
  });

  it("formats editorial section indices", () => {
    expect(formatIndex(1)).toBe("01");
    expect(formatIndex(7)).toBe("07");
    expect(formatIndex(12)).toBe("12");
    expect(formatIndex(-3)).toBe("00");
  });

  it("accepts only safe external URL schemes", () => {
    expect(isSafeExternalUrl("https://shreyanshtripathi.me")).toBe(true);
    expect(isSafeExternalUrl("mailto:dev.shreyansh369@gmail.com")).toBe(true);
    expect(isSafeExternalUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeExternalUrl("not-a-url")).toBe(false);
  });
});

describe("site foundation contracts", () => {
  it("locks the homepage to the seven agreed sections in order", () => {
    expect(homepageSections.map((s) => s.id)).toEqual([
      "hero",
      "about",
      "work",
      "experience",
      "arsenal",
      "beyond",
      "contact",
    ]);
  });

  it("marks hero through beyond as live and keeps contact upcoming in Prompt 4", () => {
    expect(homepageSections.filter((s) => s.status === "live").map((s) => s.id)).toEqual([
      "hero",
      "about",
      "work",
      "experience",
      "arsenal",
      "beyond",
    ]);
    expect(homepageSections.find((s) => s.id === "contact")?.status).toBe("upcoming");
  });

  it("defines the agreed application route map including all three case studies", () => {
    expect(plannedRoutes.map((r) => r.href)).toEqual([
      "/",
      "/about",
      "/projects/shreyanstripathi",
      "/projects/ageis-x",
      "/projects/nbos",
      "/experience",
      "/contact",
    ]);
  });
});

describe("selected work and case study contracts", () => {
  it("exposes exactly three featured projects in the agreed order", () => {
    expect(projects).toHaveLength(3);
    expect(projects.map((p) => p.slug)).toEqual(["shreyanstripathi", "ageis-x", "nbos"]);
    expect(projects.map((p) => p.href)).toEqual([
      "/projects/shreyanstripathi",
      "/projects/ageis-x",
      "/projects/nbos",
    ]);
  });

  it("cycles adjacent project navigation cleanly", () => {
    const ageis = getAdjacentProjects("ageis-x");
    expect(ageis.previous.slug).toBe("shreyanstripathi");
    expect(ageis.next.slug).toBe("nbos");

    const portfolio = getAdjacentProjects("shreyanstripathi");
    expect(portfolio.previous.slug).toBe("nbos");
    expect(portfolio.next.slug).toBe("ageis-x");
  });

  it("distinguishes NBOS planned V2 items from implemented modules", () => {
    const nbos = getProjectBySlug("nbos");
    expect(nbos).toBeDefined();
    const plannedNames = nbos?.statusMatrix
      .filter((row) => row.status === "planned")
      .map((row) => row.name)
      .join(" ");
    expect(plannedNames).toMatch(/HRMS/i);
    expect(plannedNames).toMatch(/ML Forecasting/i);
  });

  it("contextualizes AgeIS-X evaluation metrics honestly", () => {
    const ageis = getProjectBySlug("ageis-x");
    expect(ageis).toBeDefined();
    const serialized = JSON.stringify(ageis?.highlights);
    expect(serialized).toContain("95.20%");
    expect(serialized).toContain("0.9909");
    expect(serialized).toMatch(/domain-disjoint/i);
  });
});

describe("hero & about verified content contracts", () => {
  it("provides concise structured dossier and snapshot entries", () => {
    expect(heroDossierRows.length).toBeGreaterThanOrEqual(3);
    expect(aboutSnapshot.length).toBeGreaterThanOrEqual(3);
    expect(engineeringPrinciples.map((p) => p.index)).toEqual(["01", "02", "03"]);
  });

  it("omits unverified or conflicting education dates and CGPA", () => {
    const serialized = JSON.stringify({
      heroDossierRows,
      aboutSnapshot,
      engineeringPrinciples,
    });
    expect(serialized).not.toMatch(/2024|2027|7\.5|Metrics Mart/i);
  });
});

describe("experience, technical arsenal & beyond engineering contracts", () => {
  it("records verified Metrics Mart Infoline internship details without invented metrics", () => {
    expect(metricsMartExperience.company).toBe("Metrics Mart Infoline");
    expect(metricsMartExperience.location).toBe("Mumbai, India");
    expect(metricsMartExperience.duration).toBe("July 2026 – October 2026");
    expect(metricsMartExperience.systems).toHaveLength(6);
    expect(metricsMartExperience.challenges).toHaveLength(4);

    const { attributionNote, ...content } = metricsMartExperience;
    const serialized = JSON.stringify(content);
    expect(serialized).not.toMatch(/\d+\s*%|sales increase|customers served/i);
    expect(attributionNote).toMatch(/individual/i);
  });

  it("groups technical arsenal into 5 categories with honest qualitative proficiency", () => {
    expect(skillGroups.map((g) => g.key)).toEqual([
      "ai-ml",
      "languages",
      "backend",
      "frontend",
      "databases-infra",
    ]);

    const languages = skillGroups.find((g) => g.key === "languages")?.items ?? [];
    expect(languages.find((l) => l.name === "Python")?.proficiency).toBe("Intermediate");
    expect(languages.find((l) => l.name === "C++")?.proficiency).toBe("Beginner / Basic");

    const dbInfra = skillGroups.find((g) => g.key === "databases-infra")?.items ?? [];
    expect(dbInfra.some((item) => item.name === "PostgreSQL")).toBe(true);
    expect(dbInfra.some((item) => item.name === "MySQL")).toBe(true);
  });

  it("frames open-source PyTorch Ignite interest honestly without fabricated PRs", () => {
    const serialized = JSON.stringify(beyondContent);
    expect(serialized).toMatch(/PyTorch Ignite/i);
    expect(serialized).toMatch(/no merged PRs/i);
    expect(serialized).not.toMatch(/published paper|won award|certified/i);
  });
});
