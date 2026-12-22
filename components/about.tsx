"use client";

import Image from "next/image";
import { useLanguage } from "./language-provider";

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
    </div>
  );
}
