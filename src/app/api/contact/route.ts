import { NextResponse } from "next/server";
import {
  contactSchema,
  sanitizeContactPayload,
  type ContactApiResponse,
} from "@/lib/contact-schema";
import {
  createContactSupabaseClient,
  isContactFormConfigured,
} from "@/lib/supabase-server";
import { siteConfig } from "@/data/site";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_FORM_FILL_MS = 1_500;
const CLOCK_SKEW_TOLERANCE_MS = 2_000;

const ipBuckets = new Map<string, number[]>();

type RateLimitResult = {
  limited: boolean;
  retryAfterSeconds: number;
};

function checkRateLimit(ip: string, now: number): RateLimitResult {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(ip, recent);
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000),
    );
    return { limited: true, retryAfterSeconds };
  }

  recent.push(now);
  ipBuckets.set(ip, recent);

  if (ipBuckets.size > 500) {
    for (const [key, timestamps] of ipBuckets) {
      const alive = timestamps.filter((ts) => ts > cutoff);
      if (alive.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, alive);
    }
  }

  return { limited: false, retryAfterSeconds: 0 };
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isAllowedOrigin(request: Request): boolean {
  const originHeader = request.headers.get("origin");
  if (!originHeader) return true;

  let originHost: string;
  try {
    originHost = new URL(originHeader).host.toLowerCase();
  } catch {
    return false;
  }

  const allowedHosts = new Set<string>();
  const requestHost = request.headers.get("host")?.trim().toLowerCase();
  if (requestHost) allowedHosts.add(requestHost);

  try {
    allowedHosts.add(new URL(request.url).host.toLowerCase());
  } catch {
    // Ignore malformed request URLs and rely on header/config hosts.
  }

  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    try {
      allowedHosts.add(new URL(configuredSiteUrl).host.toLowerCase());
    } catch {
      // Ignore invalid configured site URL.
    }
  }

  return allowedHosts.has(originHost);
}

function jsonResponse(
  body: ContactApiResponse,
  status: number,
  extraHeaders?: Record<string, string>,
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function POST(request: Request) {
  if (!isContactFormConfigured()) {
    return jsonResponse(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: `Online form delivery is not configured yet. Please email ${siteConfig.email} directly.`,
      },
      503,
    );
  }

  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return jsonResponse(
      {
        ok: false,
        code: "UNSUPPORTED_MEDIA",
        error: "Expected a JSON request body.",
      },
      415,
    );
  }

  if (!isAllowedOrigin(request)) {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_ORIGIN",
        error: "Cross-origin submissions are not permitted.",
      },
      403,
    );
  }

  const now = Date.now();
  const rateLimit = checkRateLimit(getClientIp(request), now);
  if (rateLimit.limited) {
    return jsonResponse(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: `Too many messages sent recently. Please try again shortly or email ${siteConfig.email}.`,
      },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  let rawPayload: unknown;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_INPUT",
          error: "Request payload exceeds the maximum allowed size.",
        },
        413,
      );
    }
    rawPayload = JSON.parse(rawText);
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_INPUT",
        error: "Invalid JSON payload.",
      },
      400,
    );
  }

  const sanitizedPayload = sanitizeContactPayload(rawPayload);
  const parsed = contactSchema.safeParse(sanitizedPayload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return jsonResponse(
      {
        ok: false,
        code: "INVALID_INPUT",
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      400,
    );
  }

  // Silently ignore bot submissions that fill the hidden honeypot field.
  if (parsed.data.website && parsed.data.website.length > 0) {
    return jsonResponse({ ok: true, message: "Message received." }, 200);
  }

  // Silently ignore instant automated submissions when client timing is provided.
  if (typeof parsed.data.startedAt === "number") {
    const elapsedMs = now - parsed.data.startedAt;
    if (elapsedMs >= -CLOCK_SKEW_TOLERANCE_MS && elapsedMs < MIN_FORM_FILL_MS) {
      return jsonResponse({ ok: true, message: "Message received." }, 200);
    }
  }

  const supabase = createContactSupabaseClient();
  if (!supabase) {
    return jsonResponse(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error: `Online form delivery is not configured yet. Please email ${siteConfig.email} directly.`,
      },
      503,
    );
  }

  const { error } = await supabase.from("contact_inquiries").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    topic: parsed.data.subject,
    message: parsed.data.message,
  });

  if (error) {
    console.error("[api/contact] insert failed", { code: error.code });
    return jsonResponse(
      {
        ok: false,
        code: "SERVER_ERROR",
        error: `Unable to save your message right now. Please email ${siteConfig.email} directly.`,
      },
      500,
    );
  }

  return jsonResponse(
    {
      ok: true,
      message: "Thanks for reaching out — your message has been recorded.",
    },
    201,
  );
}
