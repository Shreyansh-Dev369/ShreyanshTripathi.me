import { z } from "zod";

const CONTROL_CHARS_EXCEPT_NEWLINE_TAB =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const BIDI_OVERRIDE_CHARS = /[\u202A-\u202E\u2066-\u2069]/g;

/**
 * Normalizes plain single-line text by stripping control/bidi characters,
 * collapsing line breaks and repeated whitespace, and trimming ends.
 */
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\r\n\t]+/g, " ")
    .replace(CONTROL_CHARS_EXCEPT_NEWLINE_TAB, "")
    .replace(BIDI_OVERRIDE_CHARS, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/**
 * Normalizes plain multiline text by converting CRLF/CR to LF, stripping
 * unsafe control/bidi characters, limiting excessive blank lines, and trimming.
 */
export function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(CONTROL_CHARS_EXCEPT_NEWLINE_TAB, "")
    .replace(BIDI_OVERRIDE_CHARS, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Sanitizes incoming JSON fields prior to Zod validation so length/format
 * checks run against the exact plain text persisted to PostgreSQL.
 */
export function sanitizeContactPayload(raw: unknown): unknown {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return raw;
  }

  const record = raw as Record<string, unknown>;
  const sanitized: Record<string, unknown> = { ...record };

  if (typeof record.name === "string") sanitized.name = sanitizeSingleLine(record.name);
  if (typeof record.email === "string") {
    sanitized.email = sanitizeSingleLine(record.email);
  }
  if (typeof record.subject === "string") {
    sanitized.subject = sanitizeSingleLine(record.subject);
  }
  if (typeof record.message === "string") {
    sanitized.message = sanitizeMultiline(record.message);
  }
  if (typeof record.website === "string") {
    sanitized.website = sanitizeSingleLine(record.website);
  }

  return sanitized;
}

/**
 * Shared client & server validation contract matching
 * supabase/migrations/20261229000001_create_contact_inquiries.sql and
 * supabase/migrations/20261229000002_harden_contact_inquiries_rls.sql constraints.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Please enter a valid email address.")
    .max(254, "Email address must be 254 characters or fewer.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(2, "Please add a brief subject (at least 2 characters).")
    .max(80, "Subject must be 80 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please share a little more detail (at least 10 characters).")
    .max(4000, "Message must be 4000 characters or fewer."),
  /** Hidden honeypot field — human visitors leave this empty. */
  website: z.string().max(200).optional(),
  /** Optional client render timestamp used for lightweight bot-speed filtering. */
  startedAt: z.number().finite().nonnegative().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactApiResponse =
  | { ok: true; message: string }
  | {
      ok: false;
      code:
        | "NOT_CONFIGURED"
        | "RATE_LIMITED"
        | "INVALID_INPUT"
        | "INVALID_ORIGIN"
        | "UNSUPPORTED_MEDIA"
        | "SERVER_ERROR";
      error: string;
      fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
    };
