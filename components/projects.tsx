"use client";

import { useCallback, useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { MdSlowMotionVideo } from "react-icons/md";
import { RxCross2, RxExternalLink } from "react-icons/rx";
import { useLanguage } from "./language-provider";
import { pick } from "@/lib/i18n";
import type { Project } from "@/lib/content";

const INITIAL_VISIBLE = 6;
const FALLBACK_BG = "linear-gradient(135deg, #2c5282 0%, #2b6cb0 45%, #285e61 100%)";

function youtubeId(url?: string) {
  return url?.match(/(?:youtu\.be\/|v=)([\w-]{11})/)?.[1];
}

const button =
  "inline-flex items-center gap-1.5 rounded-md bg-gray-100 px-3 py-1.5 text-sm font-bold text-gray-800 transition hover:bg-gray-300";
const iconLink = "rounded p-1.5 transition hover:text-primary-300";

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { lang, t } = useLanguage();
  const title = pick(project.title, lang);
  const videoId = youtubeId(project.video);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label={t("projects.close")}
        className="absolute inset-0 bg-black/50 backdrop-blur-[5px]"
        onClick={onClose}
      />
      <div className="relative flex max-h-[92vh] w-full max-w-[1200px] flex-col items-center overflow-y-auto rounded-2xl bg-tertiary-800 p-2 pt-10 md:p-10">
        <button
          type="button"
          aria-label={t("projects.close")}
          onClick={onClose}
          className="absolute right-3 top-3 rounded p-2 hover:bg-white/10"
        >
          <RxCross2 />
        </button>
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2 md:-mt-3">
          <h3 className="font-bold underline">{title}</h3>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={t("projects.visitSite")} className={iconLink}>
              <HiOutlineGlobeAlt size={20} />
            </a>
          )}
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <FaGithub size={20} />
          </a>
        </div>
        <p className="mb-5 w-full border-b border-white p-2 pb-4 text-justify indent-[30px]">
          {pick(project.description, lang)}
        </p>
        {videoId && (
          <div className="aspect-video w-full md:w-[90%]">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
              title={`${title} demo`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="size-full rounded-md"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { lang, t } = useLanguage();
  const background = project.image ? `url('${project.image}'), ${FALLBACK_BG}` : FALLBACK_BG;

  return (
    <div
      tabIndex={0}
      className="group relative h-[250px] overflow-hidden rounded-md border-2 border-tertiary-500 bg-cover bg-center shadow-lg transition-transform duration-300 hover:scale-105 focus-within:scale-105"
      style={{ backgroundImage: background }}
    >
      <p className="p-4 font-bold">{pick(project.title, lang)}</p>
      <div className="absolute inset-0 flex flex-wrap content-center items-center justify-center gap-2 bg-black/70 px-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className={button}>
            <HiOutlineGlobeAlt aria-hidden />
            {t("projects.visitSite")}
            <RxExternalLink aria-hidden />
          </a>
        )}
        <button type="button" className={button} onClick={onOpen}>
          {project.video ? <MdSlowMotionVideo aria-hidden /> : null}
          {project.video ? t("projects.demo") : t("projects.details")}
        </button>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={button}>
          <FaGithub aria-hidden />
          GitHub
          <RxExternalLink aria-hidden />
        </a>
      </div>
    </div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const visible = showAll ? projects : projects.slice(0, INITIAL_VISIBLE);

  return (
    <div className="flex w-full flex-col items-center md:py-10">
      <h2 className="mb-10 text-center text-2xl font-bold">{t("projects.title")}</h2>
      <div className="grid w-[90%] grid-cols-1 gap-10 md:w-[70%] md:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpen={() => setOpen(project)} />
        ))}
      </div>
      {projects.length > INITIAL_VISIBLE && (
        <button
          type="button"
          onClick={() => setShowAll((value) => !value)}
          className="mt-10 rounded-md border border-teal-300 px-4 py-2 font-bold text-teal-300 hover:bg-teal-300/10"
        >
          {showAll ? t("projects.showLess") : t("projects.showMore")}
        </button>
      )}
      {open && <ProjectModal project={open} onClose={close} />}
    </div>
  );
}
