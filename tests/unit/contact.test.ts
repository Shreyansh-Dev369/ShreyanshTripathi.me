import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contactSchema, sanitizeContactPayload } from "@/lib/contact-schema";
import { isResumeAvailable, RESUME_ASSET_RELATIVE_PATH } from "@/lib/resume";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

const mockInsert = vi.fn();
const mockFrom = vi.fn(() => ({ insert: mockInsert }));
const mockCreateClient = vi.fn(() => ({ from: mockFrom }));

vi.mock("@supabase/supabase-js", () => ({
  createClient: mockCreateClient,
}));

const ENV_KEYS = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SECRET_KEY",
  "SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "NEXT_PUBLIC_SITE_URL",
] as const;

let savedEnv: Partial<Record<(typeof ENV_KEYS)[number], string | undefined>> = {};

function clearSupabaseEnv() {
  for (const key of ENV_KEYS) {
    delete process.env[key];
  }
}

beforeEach(() => {
  savedEnv = {};
  for (const key of ENV_KEYS) {
    savedEnv[key] = process.env[key];
  }
  clearSupabaseEnv();
  mockInsert.mockReset();
  mockFrom.mockClear();
  mockCreateClient.mockClear();
  mockInsert.mockResolvedValue({ error: null });
});

afterEach(() => {
  for (const key of ENV_KEYS) {
    const val = savedEnv[key];
    if (val === undefined) delete process.env[key];
    else process.env[key] = val;
  }
});

describe("contact schema & sanitization", () => {
  it("accepts a valid inquiry payload and trims/lowercases email", () => {
    const sanitized = sanitizeContactPayload({
      name: "  Riya\t\nVerma  ",
      email: "  RIYA@Example.COM ",
      subject: "AI/ML\r\ninternship   opportunity\u0000",
      message: "Hello Shreyansh,\r\n\r\n\r\nwe would love to discuss a role.\u202E",
      website: "",
    });
    const parsed = contactSchema.safeParse(sanitized);
    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.name).toBe("Riya Verma");
      expect(parsed.data.email).toBe("riya@example.com");
      expect(parsed.data.subject).toBe("AI/ML internship opportunity");
      expect(parsed.data.message).toBe(
        "Hello Shreyansh,\n\nwe would love to discuss a role.",
      );
    }
  });

  it("rejects invalid emails and overly short messages after sanitization", () => {
    const sanitized = sanitizeContactPayload({
      name: "A\u0000\u0000\u0000",
      email: "not-an-email",
      subject: "x\n",
      message: "short",
    });
    const parsed = contactSchema.safeParse(sanitized);
    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      const fields = parsed.error.issues.map((i) => i.path[0]);
      expect(fields).toContain("name");
      expect(fields).toContain("email");
      expect(fields).toContain("subject");
      expect(fields).toContain("message");
    }
  });
});

describe("supabase server helper", () => {
  it("supports NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SECRET_KEY and legacy fallbacks", async () => {
    const { isContactFormConfigured, createContactSupabaseClient } =
      await import("@/lib/supabase-server");

    expect(isContactFormConfigured()).toBe(false);
    expect(createContactSupabaseClient()).toBeNull();

    // Publishable key alone must not enable privileged server writes.
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://zulqxaujhupjbwjcvjml.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_example_only";
    expect(isContactFormConfigured()).toBe(false);

    // Reject a publishable key mistakenly placed in SUPABASE_SECRET_KEY.
    process.env.SUPABASE_SECRET_KEY = "sb_publishable_wrong_slot";
    expect(isContactFormConfigured()).toBe(false);

    // Valid modern secret key works.
    process.env.SUPABASE_SECRET_KEY = "sb_secret_test_only";
    expect(isContactFormConfigured()).toBe(true);
    expect(createContactSupabaseClient()).not.toBeNull();
    expect(mockCreateClient).toHaveBeenCalledWith(
      "https://zulqxaujhupjbwjcvjml.supabase.co",
      "sb_secret_test_only",
      expect.objectContaining({
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
      }),
    );

    // Empty modern vars fall back cleanly to legacy names.
    process.env.NEXT_PUBLIC_SUPABASE_URL = "";
    process.env.SUPABASE_SECRET_KEY = "";
    process.env.SUPABASE_URL = "https://zulqxaujhupjbwjcvjml.supabase.co/";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "legacy_service_role_test";
    expect(isContactFormConfigured()).toBe(true);
    expect(createContactSupabaseClient()).not.toBeNull();
    expect(mockCreateClient).toHaveBeenLastCalledWith(
      "https://zulqxaujhupjbwjcvjml.supabase.co",
      "legacy_service_role_test",
      expect.any(Object),
    );
  });

  it("rejects insecure or credential-bearing Supabase URLs", async () => {
    const { isContactFormConfigured } = await import("@/lib/supabase-server");

    process.env.SUPABASE_SECRET_KEY = "sb_secret_test_only";
    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://zulqxaujhupjbwjcvjml.supabase.co";
    expect(isContactFormConfigured()).toBe(false);

    process.env.NEXT_PUBLIC_SUPABASE_URL =
      "https://user:pass@zulqxaujhupjbwjcvjml.supabase.co";
    expect(isContactFormConfigured()).toBe(false);

    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
    expect(isContactFormConfigured()).toBe(true);
  });
});

describe("POST /api/contact route", () => {
  const validBody = {
    name: "  Aarav Mehta  ",
    email: "  AARAV@Example.com ",
    subject: "AI/ML Role Inquiry",
    message: "Hello Shreyansh, we would love to discuss an engineering opportunity.",
    website: "",
    startedAt: Date.now() - 10_000,
  };

  function configureServerEnv() {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://zulqxaujhupjbwjcvjml.supabase.co";
    process.env.SUPABASE_SECRET_KEY = "sb_secret_test_only";
  }

  function makeRequest(
    body: unknown,
    options?: {
      ip?: string;
      contentType?: string;
      origin?: string;
      host?: string;
      rawBody?: string;
    },
  ) {
    const headers: Record<string, string> = {
      "Content-Type": options?.contentType ?? "application/json",
      "x-forwarded-for": options?.ip ?? "203.0.113.10",
      host: options?.host ?? "127.0.0.1:3000",
    };
    if (options?.origin) headers.origin = options.origin;

    return new Request("http://127.0.0.1:3000/api/contact", {
      method: "POST",
      headers,
      body: options?.rawBody ?? JSON.stringify(body),
    });
  }

  it("returns 503 NOT_CONFIGURED honestly when Supabase env vars are absent", async () => {
    const { POST } = await import("@/app/api/contact/route");
    const res = await POST(makeRequest(validBody, { ip: "198.51.100.1" }));
    expect(res.status).toBe(503);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.code).toBe("NOT_CONFIGURED");
    expect(mockInsert).not.toHaveBeenCalled();
  });

  it("rejects non-JSON, cross-origin, oversized, malformed, and invalid requests", async () => {
    configureServerEnv();
    const { POST } = await import("@/app/api/contact/route");

    const nonJson = await POST(
      makeRequest(validBody, { ip: "198.51.100.2", contentType: "text/plain" }),
    );
    expect(nonJson.status).toBe(415);

    const crossOrigin = await POST(
      makeRequest(validBody, {
        ip: "198.51.100.3",
        origin: "https://evil.example.com",
      }),
    );
    expect(crossOrigin.status).toBe(403);
    expect((await crossOrigin.json()).code).toBe("INVALID_ORIGIN");

    const oversized = await POST(
      makeRequest(null, {
        ip: "198.51.100.4",
        rawBody: JSON.stringify({ message: "a".repeat(20_000) }),
      }),
    );
    expect(oversized.status).toBe(413);

    const invalidJson = await POST(
      makeRequest(null, { ip: "198.51.100.5", rawBody: "{not json" }),
    );
    expect(invalidJson.status).toBe(400);

    const invalidFields = await POST(
      makeRequest(
        { name: "A", email: "bad", subject: "x", message: "no" },
        { ip: "198.51.100.6" },
      ),
    );
    expect(invalidFields.status).toBe(400);
    const invalidJsonBody = await invalidFields.json();
    expect(invalidJsonBody.fieldErrors).toMatchObject({
      name: expect.any(String),
      email: expect.any(String),
      subject: expect.any(String),
      message: expect.any(String),
    });
    expect(mockInsert).not.toHaveBeenCalled();
  });

  it("silently drops honeypot and instant bot submissions without writing to Supabase", async () => {
    configureServerEnv();
    const { POST } = await import("@/app/api/contact/route");

    const honeypotRes = await POST(
      makeRequest(
        { ...validBody, website: "https://spam.example" },
        { ip: "198.51.100.7" },
      ),
    );
    expect(honeypotRes.status).toBe(200);
    expect((await honeypotRes.json()).ok).toBe(true);

    const tooFastRes = await POST(
      makeRequest({ ...validBody, startedAt: Date.now() - 100 }, { ip: "198.51.100.8" }),
    );
    expect(tooFastRes.status).toBe(200);
    expect((await tooFastRes.json()).ok).toBe(true);
    expect(mockInsert).not.toHaveBeenCalled();
  });

  it("sanitizes and inserts a valid inquiry into contact_inquiries and returns 201", async () => {
    configureServerEnv();
    const { POST } = await import("@/app/api/contact/route");

    const res = await POST(
      makeRequest(
        {
          ...validBody,
          name: "  Aarav\u0000 Mehta  ",
          subject: "AI/ML\r\nRole   Inquiry",
        },
        { ip: "198.51.100.9", origin: "http://127.0.0.1:3000" },
      ),
    );

    expect(res.status).toBe(201);
    expect(res.headers.get("Cache-Control")).toBe("no-store");
    expect(await res.json()).toEqual({
      ok: true,
      message: "Thanks for reaching out — your message has been recorded.",
    });
    expect(mockFrom).toHaveBeenCalledWith("contact_inquiries");
    expect(mockInsert).toHaveBeenCalledWith({
      name: "Aarav Mehta",
      email: "aarav@example.com",
      topic: "AI/ML Role Inquiry",
      message: "Hello Shreyansh, we would love to discuss an engineering opportunity.",
    });
  });

  it("hides internal database errors behind a generic 500 SERVER_ERROR response", async () => {
    configureServerEnv();
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mockInsert.mockResolvedValueOnce({
      error: { code: "42501", message: "sensitive internal postgres detail" },
    });

    try {
      const { POST } = await import("@/app/api/contact/route");
      const res = await POST(makeRequest(validBody, { ip: "198.51.100.10" }));
      expect(res.status).toBe(500);
      const data = await res.json();
      expect(data.ok).toBe(false);
      expect(data.code).toBe("SERVER_ERROR");
      expect(JSON.stringify(data)).not.toContain("sensitive internal");
      expect(consoleSpy).toHaveBeenCalledWith("[api/contact] insert failed", {
        code: "42501",
      });
    } finally {
      consoleSpy.mockRestore();
    }
  });

  it("rate limits repeated submissions from the same IP with 429 and Retry-After", async () => {
    configureServerEnv();
    const { POST } = await import("@/app/api/contact/route");
    const ip = "198.51.100.99";

    for (let i = 0; i < 5; i += 1) {
      const res = await POST(makeRequest(validBody, { ip }));
      expect(res.status).toBe(201);
    }

    const limited = await POST(makeRequest(validBody, { ip }));
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get("Retry-After"))).toBeGreaterThan(0);
    const data = await limited.json();
    expect(data.code).toBe("RATE_LIMITED");
  });
});

describe("resume & SEO contracts", () => {
  it("reports resume available when the verified PDF exists", () => {
    expect(RESUME_ASSET_RELATIVE_PATH).toBe(
      "public/resume/Shreyansh-Tripathi-Resume.pdf",
    );
    expect(isResumeAvailable()).toBe(true);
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
