"use client";

import Image from "next/image";
import { FiDownload } from "react-icons/fi";
import { useLanguage } from "./language-provider";
import { SOCIAL_LINKS } from "./social-links";

const CV_FILES = {
  en: "/cv/Dionata-Bergmann-CV-EN.pdf",
  pt: "/cv/Dionata-Bergmann-Curriculo-PT.pdf",
};

export function Hero() {
  const { lang, t } = useLanguage();

  return (
    <div className="flex flex-col items-center px-4 pb-6 pt-[200px]">
      <div className="relative">
        <Image
          src="/windows.png"
          alt="Windows"
          width={40}
          height={40}
          className="absolute left-1/2 top-[-70px] -translate-x-1/2 rounded-full md:top-[-80px]"
        />
        <Image
          src="/android.png"
          alt="Android"
          width={40}
          height={40}
          className="absolute left-[-60px] top-0 rounded-full md:left-[-75px]"
        />
        <Image
          src="/ios.png"
          alt="Apple"
          width={40}
          height={40}
          className="absolute right-[-60px] top-0 rounded-full md:right-[-75px]"
        />
        <div className="rounded-[30%] border-2 border-tertiary-900 p-2">
          <Image
            src="/personalPicture2.png"
            alt="Dionatã Bergmann"
            width={250}
            height={375}
            priority
            className="h-auto w-[200px] rounded-[30%] md:w-[250px]"
          />
        </div>
      </div>

      <span className="mt-10 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
        <span className="size-2 rounded-full bg-emerald-400" aria-hidden />
        {t("hero.openToRemote")}
      </span>

      <h1 className="mt-4 max-w-[90%] text-center text-2xl font-bold">{t("greeting")}</h1>
      <p className="mt-2 w-[90%] text-justify text-lg leading-relaxed sm:text-center md:w-[80%]">
        {t("description")}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
        <a
          href={CV_FILES[lang]}
          download
          className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-bold text-primary-800 transition hover:bg-tertiary-100"
        >
          <FiDownload aria-hidden />
          {t("hero.downloadCv")}
        </a>
        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 text-[26px] transition hover:scale-125 hover:text-gray-400"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
