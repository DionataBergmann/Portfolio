import type { MetadataRoute } from "next";

const SITE = "https://dionatabergmann.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${SITE}/en`, "pt-BR": `${SITE}/pt` };
  return [
    { url: `${SITE}/en`, alternates: { languages } },
    { url: `${SITE}/pt`, alternates: { languages } },
  ];
}
