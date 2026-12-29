import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges conditional class names and resolves conflicting Tailwind utilities.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Formats a numeric index as a zero-padded two-digit editorial marker (e.g. 1 -> "01").
 */
export function formatIndex(value: number): string {
  if (!Number.isFinite(value) || value < 0) {
    return "00";
  }
  return String(Math.floor(value)).padStart(2, "0");
}

/**
 * Returns true when a URL uses an explicit safe web scheme (http/https or mailto).
 */
export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}
