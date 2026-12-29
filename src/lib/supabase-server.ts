import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function getValidatedSupabaseUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.username || parsed.password) return null;
    const isHttps = parsed.protocol === "https:";
    const isLocalHttp =
      parsed.protocol === "http:" &&
      (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost");
    return isHttps || isLocalHttp ? parsed.toString().replace(/\/$/, "") : null;
  } catch {
    return null;
  }
}

function readServerCredentials(): { url: string; secretKey: string } | null {
  if (typeof window !== "undefined") return null;

  const url = getValidatedSupabaseUrl(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || process.env.SUPABASE_URL?.trim(),
  );
  const secretKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !secretKey) return null;
  // Guard against pasting a low-privilege publishable key into a server secret slot.
  if (secretKey.startsWith("sb_publishable_")) return null;

  return { url, secretKey };
}

/**
 * Checks whether server-only Supabase contact credentials are present.
 * Returns only a boolean so callers never expose URLs or keys to client code.
 */
export function isContactFormConfigured(): boolean {
  return readServerCredentials() !== null;
}

/**
 * Creates a stateless server-only Supabase client strictly for inserting
 * validated contact inquiries into public.contact_inquiries (RLS enabled).
 * Never uses NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY so anonymous callers cannot
 * bypass server-side validation, honeypot, and rate limiting.
 */
export function createContactSupabaseClient(): SupabaseClient | null {
  if (typeof window !== "undefined") {
    throw new Error("createContactSupabaseClient must only be called on the server.");
  }

  const credentials = readServerCredentials();
  if (!credentials) return null;

  return createClient(credentials.url, credentials.secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
