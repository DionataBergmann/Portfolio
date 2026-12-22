import type { Lang } from "./content";

export const LOCALES: Lang[] = ["en", "pt"];
export const DEFAULT_LOCALE: Lang = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLang(value: string): value is Lang {
  return (LOCALES as string[]).includes(value);
}
