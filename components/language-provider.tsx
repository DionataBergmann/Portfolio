"use client";

import { createContext, useCallback, useContext } from "react";
import { useRouter } from "next/navigation";
import en from "@/messages/en.json";
import pt from "@/messages/pt.json";
import type { Lang } from "@/lib/content";
import { LOCALE_COOKIE } from "@/lib/locales";

const MESSAGES = { en, pt } as const;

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

export function LanguageProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const router = useRouter();

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      // Remember the choice so "/" opens in this language next time.
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      router.push(`/${next}${window.location.hash}`, { scroll: false });
    },
    [lang, router],
  );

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
