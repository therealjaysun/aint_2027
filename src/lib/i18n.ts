// Minimal i18n plumbing. Phase 1 ships English only; the structure below is
// what makes the /es, /fr, /it stubs (and later real translations) possible.
import type { Language } from "@/types";

export const DEFAULT_LANGUAGE = "en";

export const LANGUAGES: Language[] = [
  { code: "en", name: "English", available: true },
  { code: "es", name: "Español", available: false },
  { code: "fr", name: "Français", available: false },
  { code: "it", name: "Italiano", available: false },
];

export interface LocaleMeta {
  code: string;
  /** Whether translated content exists yet. */
  available: boolean;
  /** Human-readable name shown in the language switcher. */
  name: string;
}

export function isAvailable(code: string): boolean {
  return LANGUAGES.find((l) => l.code === code)?.available ?? false;
}

export function localeMeta(code: string): LocaleMeta {
  const lang = LANGUAGES.find((l) => l.code === code);
  return {
    code,
    name: lang?.name ?? code,
    available: isAvailable(code),
  };
}
