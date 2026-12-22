"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import en from "@/messages/en.json";
import pt from "@/messages/pt.json";
import type { Lang } from "@/lib/content";

const MESSAGES = { en, pt } as const;
const STORAGE_KEY = "portfolio-language";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function lookup(lang: Lang, key: string): string {
  const value = key.split(".").reduce<unknown>(
    (node, part) => (node && typeof node === "object" ? (node as Record<string, unknown>)[part] : undefined),
    MESSAGES[lang],
  );
  return typeof value === "string" ? value : key;
}

function preferredLanguage(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "pt" || stored === "en") return stored;
    // Old site stored "pt-BR".
    if (stored === "pt-BR") return "pt";
  } catch {
    // Storage can be blocked in private browsing.
  }
  const browser = window.navigator.languages?.[0] || window.navigator.language || "en";
  return browser.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const preferred = preferredLanguage();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- language is only known in the browser
    if (preferred !== "en") setLangState(preferred);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = lookup(lang, "meta.title");
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Still switch the visible language.
    }
    setLangState(next);
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) =>
      Object.entries(vars ?? {}).reduce(
        (text, [name, value]) => text.replace(`{{${name}}}`, String(value)),
        lookup(lang, key),
      ),
    [lang],
  );

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
