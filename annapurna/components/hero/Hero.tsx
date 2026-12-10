import { getDictionary, type Lang } from "@/lib/i18n";

// Deliberately not wrapped in <Reveal> — this is the first thing anyone
// sees, above the fold. Reveal's initial state is invisible until an
// IntersectionObserver fires post-hydration, which is fine for below-the-fold
// sections but would mean the hero is blank in the raw server HTML.
export function Hero({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20">
      <h1 className="text-3xl font-bold text-dark sm:text-4xl">{t.heroTitle}</h1>
      <p className="mt-3 text-lg font-semibold text-primary-dark sm:text-xl">{t.heroSubtitle}</p>
      <p className="mt-6 text-base leading-relaxed text-dark/80 sm:text-lg">
        {t.heroPre}
        <span className="font-semibold text-secondary-dark">{t.heroService1}</span>
        {t.heroMid}
        <span className="font-semibold text-secondary-dark">{t.heroService2}</span>
        {t.heroPost}
      </p>
      <p className="mt-3 text-base leading-relaxed text-dark/70 sm:text-lg">{t.heroQuestion}</p>
      <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-muted">{t.partnerNote}</p>
    </section>
  );
}
