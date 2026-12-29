import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function getValidatedSupabaseUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const isHttps = parsed.protocol === "https:";
    const isLocalHttp =
      parsed.protocol === "http:" &&
      (parsed.hostname === "127.0.0.1" || parsed.hostname === "localhost");
    return isHttps || isLocalHttp ? parsed.toString().replace(/\/$/, "") : null;
  } catch {
    return null;
  }
}

/**
 * Checks whether server-only Supabase contact credentials are present.
 * Never reads or exposes NEXT_PUBLIC_ service keys.
 */
export function isContactFormConfigured(): boolean {
  if (typeof window !== "undefined") return false;
  const url = getValidatedSupabaseUrl(process.env.SUPABASE_URL);
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return Boolean(url && serviceKey);
}

/**
 * Creates a stateless server-only Supabase client strictly for inserting
 * validated contact inquiries into public.contact_inquiries (RLS enabled).
 */
export function createContactSupabaseClient(): SupabaseClient | null {
  if (typeof window !== "undefined") {
    throw new Error("createContactSupabaseClient must only be called on the server.");
  }
  const url = getValidatedSupabaseUrl(process.env.SUPABASE_URL);
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
