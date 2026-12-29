import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
import { POST } from "@/app/api/contact/route";
import { isResumeAvailable, RESUME_ASSET_RELATIVE_PATH } from "@/lib/resume";
import { isContactFormConfigured } from "@/lib/supabase-server";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("contact schema & API contracts", () => {
  it("accepts a valid inquiry payload and trims/lowercases email", () => {
    const parsed = contactSchema.safeParse({
      name: "  Riya Verma  ",
      email: "  RIYA@Example.COM ",
      subject: "AI/ML internship opportunity",
      message: "Hello Shreyansh, we would love to discuss an engineering role.",
      website: "",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.name).toBe("Riya Verma");
      expect(parsed.data.email).toBe("riya@example.com");
    }
  });

  it("rejects invalid emails and overly short messages", () => {
    const parsed = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      subject: "x",
      message: "short",
    });
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const fields = parsed.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("email");
      expect(fields).toContain("subject");
      expect(fields).toContain("message");
    }
  });

  it("returns 503 NOT_CONFIGURED honestly when Supabase env vars are absent", async () => {
    const prevUrl = process.env.SUPABASE_URL;
    const prevKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;

    try {
      expect(isContactFormConfigured()).toBe(false);
      const req = new Request("http://127.0.0.1:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Test User",
          email: "test@example.com",
          subject: "Hello",
          message: "Testing unconfigured contact route fallback behavior.",
        }),
      });
      const res = await POST(req);
      expect(res.status).toBe(503);
      const data = await res.json();
      expect(data.ok).toBe(false);
      expect(data.code).toBe("NOT_CONFIGURED");
    } finally {
      if (prevUrl !== undefined) process.env.SUPABASE_URL = prevUrl;
      if (prevKey !== undefined) process.env.SUPABASE_SERVICE_ROLE_KEY = prevKey;
    }
  });
});

describe("resume & SEO contracts", () => {
  it("reports resume unavailable until the real PDF exists", () => {
    expect(RESUME_ASSET_RELATIVE_PATH).toBe(
      "public/resume/Shreyansh-Tripathi-Resume.pdf",
    );
    expect(isResumeAvailable()).toBe(false);
  });

  it("generates sitemap and robots using the verified domain", () => {
    const entries = sitemap();
    expect(entries.map((e) => e.url)).toEqual([
      "https://shreyanshtripathi.me",
      "https://shreyanshtripathi.me/about",
      "https://shreyanshtripathi.me/experience",
      "https://shreyanshtripathi.me/projects/shreyanstripathi",
      "https://shreyanshtripathi.me/projects/ageis-x",
      "https://shreyanshtripathi.me/projects/nbos",
      "https://shreyanshtripathi.me/contact",
    ]);

    const robotsConfig = robots();
    expect(robotsConfig.sitemap).toBe("https://shreyanshtripathi.me/sitemap.xml");
    expect(robotsConfig.rules).toMatchObject({
      allow: "/",
      disallow: "/api/",
    });
  });
});
