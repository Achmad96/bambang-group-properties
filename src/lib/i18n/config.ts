export type Locale = "id" | "en";

export const DEFAULT_LOCALE: Locale = "id";
export const LOCALE_COOKIE = "bambang_locale";

export function normalizeLocale(value?: string | null): Locale {
  if (value === "en" || value === "id") {
    return value;
  }
  return DEFAULT_LOCALE;
}
