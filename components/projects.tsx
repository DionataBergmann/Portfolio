"use client";

import { useCallback, useEffect, useState } from "react";
import { FaGithub, FaPlay } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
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

function DemoPlayer({ project, title }: { project: Project; title: string }) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const videoId = youtubeId(project.video);
  const localVideo = project.video && !videoId ? project.video : undefined;

  if (localVideo && playing) {
    return (
      <video
        src={localVideo}
        poster={project.image}
        controls
        autoPlay
        playsInline
        className="aspect-video w-full rounded-md bg-black"
      />
    );
  }

  if (videoId && playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
        title={`${title} demo`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-md"
      />
    );
  }

  const thumb = project.image ?? (videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : undefined);
  const background = thumb ? `url('${thumb}'), ${FALLBACK_BG}` : FALLBACK_BG;

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-md border border-tertiary-500 bg-cover bg-center"
      style={{ backgroundImage: background }}
    >
      {(videoId || localVideo) && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/35 transition hover:bg-black/20"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-white/90 text-tertiary-900 shadow-lg transition group-hover:scale-110">
            <FaPlay size={22} className="ml-1" aria-hidden />
          </span>
          <span className="rounded bg-black/60 px-2 py-0.5 text-sm font-bold">{t("projects.playDemo")}</span>
        </button>
      )}
    </div>
  );
}

function ProjectModal({
  project,
  all,
  onSelect,
  onClose,
}: {
  project: Project;
  all: Project[];
  onSelect: (project: Project) => void;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  const title = pick(project.title, lang) ?? "";
  const index = all.findIndex((item) => item.slug === project.slug);
  const previous = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];
  const related = (project.related ?? [])
    .map((slug) => all.find((item) => item.slug === slug))
    .filter((item): item is Project => Boolean(item));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onSelect(previous);
      if (event.key === "ArrowRight") onSelect(next);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onSelect, previous, next]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const arrow =
    "flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center md:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <button
        type="button"
        aria-label={t("projects.close")}
        className="absolute inset-0 hidden bg-black/60 backdrop-blur-[5px] md:block"
        onClick={onClose}
      />
      <div className="relative flex h-full w-full max-w-[1100px] flex-col overflow-hidden bg-tertiary-800 md:h-auto md:max-h-[90vh] md:rounded-2xl md:border md:border-tertiary-500/60 md:shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-tertiary-900 px-4 py-3 md:px-6">
          <h3 className="truncate text-lg font-bold">{title}</h3>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" aria-label={t("projects.previous")} className={arrow} onClick={() => onSelect(previous)}>
              <FiChevronLeft size={20} />
            </button>
            <button type="button" aria-label={t("projects.next")} className={arrow} onClick={() => onSelect(next)}>
              <FiChevronRight size={20} />
            </button>
            <button type="button" aria-label={t("projects.close")} className={`${arrow} ml-2`} onClick={onClose}>
              <RxCross2 size={18} />
            </button>
          </div>
        </div>

        <div className="grid gap-6 overflow-y-auto p-4 md:grid-cols-[3fr_2fr] md:p-6">
          <DemoPlayer key={project.slug} project={project} title={title} />

          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={button}>
                  <HiOutlineGlobeAlt aria-hidden />
                  {t("projects.visitSite")}
                  <RxExternalLink aria-hidden />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={button}>
                  <FaGithub aria-hidden />
                  GitHub
                  <RxExternalLink aria-hidden />
                </a>
              )}
            </div>

            <p className="leading-relaxed text-[#cbd5e0]">{pick(project.description, lang)}</p>

            {project.stack.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-wide text-tertiary-200">{t("projects.stack")}</p>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded border border-tertiary-500 px-2 py-0.5 text-sm text-[#cbd5e0]">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {related.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-wide text-tertiary-200">{t("projects.alsoIn")}</p>
                <div className="flex flex-wrap gap-2">
                  {related.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => onSelect(item)}
                      className="inline-flex items-center gap-1 rounded-md border border-teal-300/70 px-3 py-1 text-sm font-bold text-teal-300 transition hover:bg-teal-300/10"
                    >
                      {pick(item.title, lang)}
                      <FiChevronRight aria-hidden />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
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
      <p className="p-4 font-bold [text-shadow:0_1px_4px_rgba(0,0,0,0.75)]">{pick(project.title, lang)}</p>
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
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className={button}>
            <FaGithub aria-hidden />
            GitHub
            <RxExternalLink aria-hidden />
          </a>
        )}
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
      {open && <ProjectModal project={open} all={projects} onSelect={setOpen} onClose={close} />}
    </div>
  );
}
