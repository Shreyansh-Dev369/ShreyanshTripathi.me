import { z } from "zod";

/**
 * Shared client & server validation contract matching
 * supabase/migrations/20261229000001_create_contact_inquiries.sql constraints.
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
        | "UNSUPPORTED_MEDIA"
        | "SERVER_ERROR";
      error: string;
      fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
    };
