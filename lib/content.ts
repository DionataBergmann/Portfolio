import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

export type Lang = "pt" | "en";
export type Localized<T = string> = T | { pt: T; en: T };

export type TimelineEntry = {
  slug: string;
  title: Localized;
  role: Localized;
  start: string;
  end: string | null;
  note?: Localized;
  logo: string;
  link?: string;
  techs?: string[];
  bullets: Localized<string[]>;
};

export type ProjectPart = {
  label: string;
  detail?: Localized;
  live?: string;
  video?: string;
  github: string;
};

export type Project = {
  slug: string;
  title: Localized;
  image: string;
  stack: string[];
  description: Localized;
  parts: ProjectPart[];
};

const CONTENT_DIR = path.join(process.cwd(), "content");

function readFrontmatter(file: string) {
  const raw = fs.readFileSync(file, "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error(`Missing frontmatter in ${file}`);
  return YAML.parse(match[1]) as Record<string, unknown>;
}

function readCollection<T>(folder: string): T[] {
  const dir = path.join(CONTENT_DIR, folder);
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => ({
      slug: name.replace(/^\d+-/, "").replace(/\.md$/, ""),
      ...readFrontmatter(path.join(dir, name)),
    }) as T);
}

export function getExperience() {
  return readCollection<TimelineEntry>("experience");
}

export function getEducation() {
  return readCollection<TimelineEntry>("education");
}

export function getProjects() {
  return readCollection<Project>("projects");
}
