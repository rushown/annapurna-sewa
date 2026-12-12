import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import type { NoticeView } from "@/lib/notices";

/**
 * One thin line at the top of the home page with the current notice. The
 * details live on their own page and on the notices page, so the home page
 * stays short on a phone.
 */
export function NoticeBar({ notice, lang }: { notice: NoticeView; lang: Lang }) {
  const t = getDictionary(lang);
  const noticeHref = `${PATHS.notices[lang]}#${notice.slug}`;

  return (
    <section aria-label={t.noticeStripLabel} className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-accent/40 bg-accent-light/30 px-3 py-2 text-xs leading-relaxed text-dark sm:text-sm">
        <span className="flex min-w-0 basis-full items-start gap-2 sm:flex-1 sm:basis-auto">
          <Megaphone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
          <span>
            <span className="font-bold">{t.noticeStripLabel}:</span>{" "}
            <Link href={notice.href ?? noticeHref} className="hover:underline">
              {notice.headline}
            </Link>
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-3 pl-6 font-semibold sm:pl-0">
          {notice.href && (
            <Link href={notice.href} className="inline-flex items-center gap-1 text-primary-dark underline">
              {t.noticeDetails}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          )}
          <Link href={PATHS.notices[lang]} className="text-primary-dark underline">
            {t.noticeAll}
          </Link>
        </span>
      </div>
    </section>
  );
}
