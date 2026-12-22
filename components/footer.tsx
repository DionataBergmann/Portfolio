"use client";

import { useLanguage } from "./language-provider";
import { SOCIAL_LINKS } from "./social-links";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="px-6 pb-10 pt-4">
      <div className="mx-auto mb-6 h-px max-w-[720px] bg-white/30" />
      <div className="mb-3 flex justify-center gap-5">
        {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-white/65 hover:text-white"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
      <p className="text-center text-[13px] text-white/65">
        {t("footer.copyright", { year: new Date().getFullYear() })}
      </p>
    </footer>
  );
}
