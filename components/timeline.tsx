"use client";

import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";
import { useLanguage } from "./language-provider";
import { RichText } from "./rich-text";
import { LOGOS, TECHS } from "@/lib/assets";
import { formatPeriod, pick } from "@/lib/i18n";
import type { TimelineEntry } from "@/lib/content";

function Logo({ entry, title, className }: { entry: TimelineEntry; title: string; className: string }) {
  const image = (
    <Image
      src={LOGOS[entry.logo] ?? LOGOS.consulting}
      alt={title}
      width={60}
      height={60}
      className="size-full object-cover transition group-hover:brightness-50"
    />
  );
  const base = `group z-10 flex items-center justify-center overflow-hidden rounded-full border-2 border-tertiary-500 bg-primary-800 ${className}`;

  if (!entry.link) return <div className={base}>{image}</div>;
  return (
    <a href={entry.link} target="_blank" rel="noopener noreferrer" aria-label={title} className={base}>
      {image}
      <FaExternalLinkAlt
        size={16}
        aria-hidden
        className="absolute opacity-0 transition group-hover:opacity-100"
      />
    </a>
  );
}

export function Timeline({ titleKey, entries }: { titleKey: string; entries: TimelineEntry[] }) {
  const { lang, t } = useLanguage();

  return (
    <div className="mx-auto flex max-w-[1220px] flex-col items-center px-4 py-10 md:px-10 lg:px-0">
      <h2 className="mb-10 text-center text-2xl font-bold lg:mb-20">{t(titleKey)}</h2>

      <div className="relative w-full">
        <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-tertiary-500" aria-hidden />

        {entries.map((entry, index) => {
          const title = pick(entry.title, lang) ?? "";
          const note = pick(entry.note, lang);
          const period = formatPeriod(entry.start, entry.end, lang);
          const isRight = index % 2 === 0;

          return (
            <div
              key={entry.slug}
              className={`relative mb-5 flex flex-col items-center p-2.5 lg:flex-row lg:p-5 ${
                isRight ? "lg:justify-end" : ""
              }`}
            >
              <Logo entry={entry} title={title} className="relative mb-9 size-[60px] lg:hidden" />
              <Logo
                entry={entry}
                title={title}
                className="absolute left-1/2 top-[45%] hidden size-[45px] -translate-x-1/2 lg:flex"
              />

              <article className="relative z-10 w-full max-w-[600px] rounded-md bg-tertiary-900 p-5 shadow-md lg:w-[calc(50%-70px)] lg:max-w-[540px]">
                <h3 className="text-[22px] font-bold text-tertiary-200">{title}</h3>
                <p className="mb-1 text-lg text-tertiary-200">{pick(entry.role, lang)}</p>
                <p className="mb-3 text-sm font-medium text-primary-300">
                  {period}
                  {note ? ` · ${note}` : ""}
                </p>
                <ul className="mb-4 text-lg text-[#cbd5e0]">
                  {(pick(entry.bullets, lang) ?? []).map((bullet) => (
                    <li key={bullet} className="mb-5 pl-4 text-justify leading-normal [text-align-last:left]">
                      <span className="inline-block -indent-4">●</span>
                      <RichText text={bullet} />
                    </li>
                  ))}
                </ul>
                {entry.techs && entry.techs.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {entry.techs.map((key) =>
                      TECHS[key] ? (
                        <Image
                          key={key}
                          src={TECHS[key].src}
                          alt={TECHS[key].label}
                          title={TECHS[key].label}
                          width={30}
                          height={30}
                        />
                      ) : null,
                    )}
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
