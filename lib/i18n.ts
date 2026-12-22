import type { Lang, Localized } from "./content";

export function pick<T>(value: Localized<T> | undefined, lang: Lang): T | undefined {
  if (value && typeof value === "object" && !Array.isArray(value) && "pt" in value && "en" in value) {
    return (value as { pt: T; en: T })[lang];
  }
  return value as T | undefined;
}

const MONTHS: Record<Lang, string[]> = {
  pt: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

function month(value: string, lang: Lang) {
  const [year, m] = value.split("-");
  return `${MONTHS[lang][Number(m) - 1]} ${year}`;
}

export function formatPeriod(start: string, end: string | null, lang: Lang) {
  const to = end ? month(end, lang) : lang === "pt" ? "atual" : "Present";
  return `${month(start, lang)} – ${to}`;
}
