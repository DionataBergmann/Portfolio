"use client";

import { useCallback, useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { MdSlowMotionVideo } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { useLanguage } from "./language-provider";
import { pick } from "@/lib/i18n";
import type { Project, ProjectPart } from "@/lib/content";

const INITIAL_VISIBLE = 6;
const FALLBACK_BG = "linear-gradient(135deg, #2c5282 0%, #2b6cb0 45%, #285e61 100%)";

function youtubeId(url: string) {
  return url.match(/(?:youtu\.be\/|v=)([\w-]{11})/)?.[1];
}

const chip =
  "inline-flex items-center gap-1.5 rounded-md bg-gray-100 px-3 py-1.5 text-sm font-bold text-gray-800 transition hover:bg-gray-300";

function PartLinks({ part, onDemo }: { part: ProjectPart; onDemo: (url: string) => void }) {
  const { t } = useLanguage();
  return (
    <>
      {part.live && (
        <a href={part.live} target="_blank" rel="noopener noreferrer" className={chip}>
          <HiOutlineGlobeAlt aria-hidden />
          {t("projects.visitSite")}
        </a>
      )}
      {part.video && (
        <button type="button" className={chip} onClick={() => onDemo(part.video!)}>
          <MdSlowMotionVideo aria-hidden />
          {t("projects.demo")}
        </button>
      )}
      <a href={part.github} target="_blank" rel="noopener noreferrer" className={chip}>
        <FaGithub aria-hidden />
        GitHub
      </a>
    </>
  );
}

function ProjectModal({
  project,
  video,
  onVideo,
  onClose,
}: {
  project: Project;
  video: string | null;
  onVideo: (url: string) => void;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  const id = video ? youtubeId(video) : undefined;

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
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label={t("projects.close")}
        className="absolute inset-0 bg-black/50 backdrop-blur-[5px]"
        onClick={onClose}
      />
      <div className="relative max-h-[92vh] w-full max-w-[1200px] overflow-y-auto rounded-2xl bg-tertiary-800 p-4 md:p-10">
        <button
          type="button"
          aria-label={t("projects.close")}
          onClick={onClose}
          className="absolute right-3 top-3 rounded p-2 hover:bg-white/10"
        >
          <RxCross2 />
        </button>
        <h3 className="mb-4 text-center font-bold underline">{pick(project.title, lang)}</h3>
        <p className="mb-5 border-b border-white pb-4 text-justify indent-[30px]">{pick(project.description, lang)}</p>

        <ul className="mb-6 space-y-3">
          {project.parts.map((part) => (
            <li key={part.label} className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="font-bold text-tertiary-200">{part.label}</span>
                {part.detail && <span className="text-sm text-[#cbd5e0]"> · {pick(part.detail, lang)}</span>}
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <PartLinks part={part} onDemo={onVideo} />
              </div>
            </li>
          ))}
        </ul>

        {id && (
          <div className="mx-auto aspect-video w-full md:w-[90%]">
            <iframe
              key={id}
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
              title={`${pick(project.title, lang)} demo`}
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

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (video: string | null) => void }) {
  const { lang, t } = useLanguage();
  const firstVideo = project.parts.find((part) => part.video)?.video ?? null;
  const background = project.image ? `url('${project.image}'), ${FALLBACK_BG}` : FALLBACK_BG;

  return (
    <div
      tabIndex={0}
      className="group relative h-[250px] overflow-hidden rounded-md border-2 border-tertiary-500 bg-cover bg-center shadow-lg transition-transform duration-300 hover:scale-105 focus-within:scale-105"
      style={{ backgroundImage: background }}
    >
      <div className="bg-gradient-to-b from-black/60 to-transparent p-4">
        <p className="font-bold">{pick(project.title, lang)}</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1.5 bg-gradient-to-t from-black/70 to-transparent p-3 pt-6">
        {project.stack.map((tech) => (
          <span key={tech} className="rounded bg-tertiary-900/85 px-2 py-0.5 text-xs text-tertiary-100">
            {tech}
          </span>
        ))}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/75 px-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
        {project.parts.length > 1 ? (
          project.parts.map((part) => (
            <div key={part.label} className="flex flex-wrap items-center justify-center gap-2">
              <span className="w-16 text-right text-sm font-bold text-tertiary-100">{part.label}</span>
              <PartLinks part={part} onDemo={(url) => onOpen(url)} />
            </div>
          ))
        ) : (
          <div className="flex flex-wrap justify-center gap-2">
            <PartLinks part={project.parts[0]} onDemo={(url) => onOpen(url)} />
          </div>
        )}
        <button
          type="button"
          onClick={() => onOpen(firstVideo)}
          className="text-sm font-bold text-tertiary-100 underline underline-offset-4 hover:text-white"
        >
          {t("projects.details")}
        </button>
      </div>
    </div>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<{ project: Project; video: string | null } | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const visible = showAll ? projects : projects.slice(0, INITIAL_VISIBLE);

  return (
    <div className="flex w-full flex-col items-center md:py-10">
      <h2 className="mb-10 text-center text-2xl font-bold">{t("projects.title")}</h2>
      <div className="grid w-[90%] grid-cols-1 gap-10 md:w-[70%] md:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpen={(video) => setOpen({ project, video })} />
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
      {open && (
        <ProjectModal
          project={open.project}
          video={open.video}
          onVideo={(video) => setOpen({ ...open, video })}
          onClose={close}
        />
      )}
    </div>
  );
}
