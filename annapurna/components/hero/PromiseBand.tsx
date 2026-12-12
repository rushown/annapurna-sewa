import { HandHelping } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";

/** The company's promise, placed first on the home page, above the notice. */
export function PromiseBand({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section aria-labelledby="promise-title" className="bg-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-3">
          <HandHelping className="mt-1 size-6 shrink-0 text-accent" aria-hidden="true" />
          <div>
            <h2 id="promise-title" className="text-lg leading-snug font-bold sm:text-xl">
              {t.promiseTitle}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-white/80">{t.promiseText}</p>
          </div>
        </div>
        <a
          href={PATHS.shram[lang]}
          className="shrink-0 self-start rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-dark hover:bg-white/90 sm:self-center"
        >
          {t.promiseFees}
        </a>
      </div>
    </section>
  );
}
