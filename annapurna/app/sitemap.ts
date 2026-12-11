import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { LANGS, PATHS } from "@/lib/i18n";
import { getNotices } from "@/lib/notices";

export default function sitemap(): MetadataRoute.Sitemap {
  const newestNotice = getNotices()[0]?.date;

  return Object.entries(PATHS).flatMap(([page, paths]) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}${paths[lang]}`,
      lastModified: page === "notices" ? newestNotice : undefined,
      alternates: { languages: { ne: `${SITE_URL}${paths.ne}`, en: `${SITE_URL}${paths.en}` } },
    })),
  );
}
