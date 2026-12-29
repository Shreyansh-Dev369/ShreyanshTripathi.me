import { describe, expect, it } from "vitest";
import { cn, formatIndex, isSafeExternalUrl } from "@/lib/utils";
import { homepageSections, plannedRoutes } from "@/data/site";
import { aboutSnapshot, engineeringPrinciples, heroDossierRows } from "@/data/about";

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

  it("marks only hero and about as live in Prompt 2", () => {
    expect(homepageSections.filter((s) => s.status === "live").map((s) => s.id)).toEqual([
      "hero",
      "about",
    ]);
  });

  it("defines the agreed application route map", () => {
    expect(plannedRoutes.map((r) => r.href)).toEqual([
      "/",
      "/about",
      "/projects/ageis-x",
      "/projects/nbos",
      "/experience",
      "/contact",
    ]);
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
