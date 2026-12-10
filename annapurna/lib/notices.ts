// Notices: one JSON file per notice in content/notices/. Read at build time,
// so adding a file is all it takes to publish one. Server-only (uses fs).

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import type { Lang } from "./i18n";

const NOTICES_DIR = path.join(process.cwd(), "content", "notices");

const text = z.object({ ne: z.string().min(1), en: z.string().min(1) });

export const NoticeSchema = z.object({
  date: z.iso.date(),
  important: z.boolean(),
  showOnHome: z.boolean(),
  title: text,
  body: text,
  items: z.object({ ne: z.array(z.string().min(1)), en: z.array(z.string().min(1)) }),
});

export type Notice = z.infer<typeof NoticeSchema> & { slug: string };

/** A notice in one language, safe to pass to client components. */
export interface NoticeView {
  slug: string;
  date: string;
  dateLabel: string;
  important: boolean;
  title: string;
  body: string;
  items: string[];
}

export function parseNotice(fileName: string, json: string): Notice {
  try {
    return { slug: fileName.replace(/\.json$/, ""), ...NoticeSchema.parse(JSON.parse(json)) };
  } catch (error) {
    throw new Error(`content/notices/${fileName}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function sortNewestFirst(notices: Notice[]): Notice[] {
  return [...notices].sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug));
}

export function getNotices(): Notice[] {
  const files = readdirSync(NOTICES_DIR).filter((name) => name.endsWith(".json"));
  return sortNewestFirst(files.map((name) => parseNotice(name, readFileSync(path.join(NOTICES_DIR, name), "utf8"))));
}

export function getHomeNotice(notices: Notice[]): Notice | undefined {
  return notices.find((notice) => notice.showOnHome);
}

export function toNoticeView(notice: Notice, lang: Lang): NoticeView {
  return {
    slug: notice.slug,
    date: notice.date,
    dateLabel: new Date(`${notice.date}T00:00:00Z`).toLocaleDateString(lang === "ne" ? "ne-NP" : "en-GB", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }),
    important: notice.important,
    title: notice.title[lang],
    body: notice.body[lang],
    items: notice.items[lang],
  };
}
