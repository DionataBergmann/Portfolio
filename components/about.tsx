"use client";

import Image from "next/image";
import { useLanguage } from "./language-provider";

const STACK: { key: string; items: string[] }[] = [
  { key: "stack.frontend", items: ["React", "Next.js", "TypeScript", "Redux", "Tailwind", "Styled Components", "Vite", "Micro-frontends"] },
  { key: "stack.mobile", items: ["React Native", "Expo", "Expo Router", "EAS", "App Store", "Google Play"] },
  { key: "stack.backend", items: ["Node.js", "NestJS", "GraphQL", "REST", "PostgreSQL", "Docker"] },
  { key: "stack.tools", items: ["Jest", "Vitest", "Storybook", "Playwright", "Git", "CI/CD"] },
];

export function About() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col pb-10">
      <h2 className="mt-10 text-center text-2xl font-bold">{t("aboutMe.title")}</h2>
      <div className="flex flex-col items-center justify-center px-4 md:flex-row">
        <Image
          src="/personalPicture2.png"
          alt={t("aboutMe.imageAlt")}
          width={180}
          height={230}
          className="mt-10 h-[230px] w-[180px] rounded-[20%] object-cover md:mr-10 md:mt-0"
        />
        <p className="mt-5 max-w-[95%] indent-[1em] text-justify text-lg leading-[1.8] text-tertiary-100 md:mt-0 md:max-w-[900px] md:indent-[2em]">
          {t("aboutMe.description")}
        </p>
      </div>

      <div className="mx-auto mt-14 w-[90%] max-w-[1120px]">
        <h3 className="mb-6 text-center text-xl font-bold">{t("stack.title")}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((group) => (
            <div key={group.key} className="rounded-md bg-tertiary-900 p-4 shadow-md">
              <p className="mb-3 text-sm font-bold uppercase tracking-wide text-tertiary-200">{t(group.key)}</p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded border border-tertiary-500 px-2 py-0.5 text-sm text-[#cbd5e0]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
