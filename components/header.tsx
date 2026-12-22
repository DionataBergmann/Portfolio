"use client";

import { useEffect, useState } from "react";
import { RxCross2, RxHamburgerMenu } from "react-icons/rx";
import { useLanguage } from "./language-provider";
import type { Lang } from "@/lib/content";

const SECTIONS = [
  { id: "home", key: "navigation.home" },
  { id: "experiencia", key: "navigation.experience" },
  { id: "educacao", key: "navigation.education" },
  { id: "projetos", key: "navigation.projects" },
  { id: "sobre", key: "navigation.about" },
  { id: "contato", key: "navigation.contact" },
] as const;

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
];

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const links = (onClick?: () => void) =>
    SECTIONS.map(({ id, key }) => (
      <a
        key={id}
        href={`#${id}`}
        onClick={onClick}
        aria-current={active === id ? "true" : undefined}
        className={`px-3 py-1.5 text-base font-bold transition-colors hover:border-b-2 hover:text-primary-300 ${
          active === id ? "border-b-2 text-primary-300" : "text-white"
        }`}
      >
        {t(key)}
      </a>
    ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-tertiary-900 p-1 shadow-md md:justify-around">
      <div className="flex min-w-0 items-center">
        <button
          type="button"
          onClick={() => setLang(lang === "pt" ? "en" : "pt")}
          aria-label={t("language.switch")}
          title={t("language.switch")}
          className="group ml-2 mr-3 flex shrink-0 overflow-hidden rounded-md border border-white/70"
        >
          {LANGUAGES.map(({ code, label }) => (
            <span
              key={code}
              aria-hidden
              className={`px-2 py-1.5 text-[13px] font-bold leading-none tracking-wide transition-colors ${
                lang === code ? "bg-white text-tertiary-900" : "text-white group-hover:bg-white/30"
              }`}
            >
              {label}
            </span>
          ))}
        </button>
        <span className="truncate text-base font-bold">Dionatã Bergmann</span>
      </div>

      <nav className="hidden py-1 md:flex">{links()}</nav>

      <button
        type="button"
        aria-label={t("menu.open")}
        className="p-2.5 md:hidden"
        onClick={() => setMenuOpen(true)}
      >
        <RxHamburgerMenu size={18} />
      </button>

      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label={t("menu.close")}
            className="absolute inset-0 bg-black/60"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-72 flex-col bg-tertiary-900 p-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xl font-bold">Menu</span>
              <button type="button" aria-label={t("menu.close")} onClick={() => setMenuOpen(false)}>
                <RxCross2 size={18} />
              </button>
            </div>
            <nav className="flex flex-col items-start gap-4">{links(() => setMenuOpen(false))}</nav>
          </div>
        </div>
      )}
    </header>
  );
}
