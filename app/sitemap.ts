import type { MetadataRoute } from "next";
import { getLanguageAlternates, getVisibleProjects, locales, site } from "@/src/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const localizedPaths = [
    "",
    "/about",
    "/resume",
    ...getVisibleProjects().map((project) => `/project/${project.slug}`),
  ];

  return localizedPaths.flatMap((path) => {
    const alternates = getLanguageAlternates(path);
    const languages = Object.fromEntries(
      Object.entries(alternates).map(([language, href]) => [language, `${site.url}${href}`]),
    );

    return locales.map((locale) => ({ url: `${site.url}${alternates[locale]}`, alternates: { languages } }));
  });
}
