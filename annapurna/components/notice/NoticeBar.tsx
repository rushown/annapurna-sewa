"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Megaphone } from "lucide-react";
import { PATHS } from "@/lib/i18n";
import type { NoticeView } from "@/lib/notices";
import { useLang } from "@/components/ui/LangProvider";
import { HEADER_HEIGHT_PX } from "@/components/layout/layoutConstants";

const COMPACT_HEIGHT_PX = 56;

/**
 * Collapsible सूचना notice card. Once the whole card has scrolled past, a
 * compact reminder pill appears and stays pinned just below the header.
 *
 * The card itself always stays in the page flow. Hiding it would pull the rest
 * of the page up by its height, which made in-page links such as #fees land in
 * the wrong place. The pill is `fixed` (not `sticky`) because `sticky` only
 * stays pinned while its own parent section is in view.
 */
export function NoticeBar({ notice }: { notice: NoticeView }) {
  const { lang, t } = useLang();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(true);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Out of view above the header, not merely still below the screen.
        if (entry) setIsCompact(!entry.isIntersecting && entry.boundingClientRect.top < HEADER_HEIGHT_PX);
      },
      { rootMargin: `-${HEADER_HEIGHT_PX + 8}px 0px 0px 0px`, threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function scrollToOriginal() {
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setDetailsOpen(true);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pt-4 sm:px-6">
      {isCompact && (
        <div
          className="fixed inset-x-4 z-40 mx-auto max-w-6xl rounded-2xl border border-accent/30 bg-white/95 shadow-brand backdrop-blur-md sm:inset-x-6"
          style={{ top: HEADER_HEIGHT_PX + 8, height: COMPACT_HEIGHT_PX }}
        >
          <button
            type="button"
            onClick={scrollToOriginal}
            className="flex h-full w-full items-center justify-between gap-3 px-4 text-left sm:px-5"
          >
            <span className="flex items-center gap-2 text-sm font-semibold text-dark">
              <Megaphone className="size-4 text-accent" aria-hidden="true" />
              <span className="font-nepali">{t.notice}</span>
            </span>
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">{t.open}</span>
          </button>
        </div>
      )}

      <div
        ref={cardRef}
        className="scroll-mt-28 rounded-2xl border border-accent/30 bg-accent-light/20 p-4 shadow-sm sm:p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-semibold text-dark">
            <Megaphone className="size-4 text-accent" aria-hidden="true" />
            <span className="font-nepali">{t.notice}</span>
            {notice.important && (
              <span className="rounded-full bg-secondary-dark px-2.5 py-0.5 text-[11px] font-bold text-white">
                {t.important}
              </span>
            )}
          </span>
          <button
            type="button"
            aria-expanded={detailsOpen}
            onClick={() => setDetailsOpen((open) => !open)}
            className="rounded-full border border-black/10 px-3 py-1 text-xs font-semibold text-muted hover:bg-black/5"
          >
            {detailsOpen ? t.hide : t.show}
          </button>
        </div>
        {detailsOpen && (
          <div className="mt-3 font-nepali text-sm leading-relaxed text-dark/90">
            <p className="font-semibold text-dark">{notice.title}</p>
            <p className="text-xs text-muted">{notice.dateLabel}</p>
            <p className="mt-2">{notice.body}</p>
            {notice.items.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {notice.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <Link href={PATHS.notices[lang]} className="mt-3 inline-block font-semibold text-primary-dark underline">
              {t.allNotices}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
