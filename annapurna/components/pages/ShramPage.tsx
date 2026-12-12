import { getDictionary, type Lang } from "@/lib/i18n";
import { getFaq } from "@/lib/site-content";
import { FeeTable } from "@/components/calculator/FeeTable";
import { ReturnPolicy } from "@/components/policy/ReturnPolicy";
import { PermitCard } from "@/components/services/PermitCard";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { ServicePage } from "./ServicePage";

export function ShramPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="shram"
      title={t.shramPageTitle}
      intro={t.shramPageIntro}
    >
      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <PermitCard />
      </div>
      <FeeTable lang={lang} />
      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-xl font-bold text-dark sm:text-2xl">
          {t.faqTitle}
        </h2>
        <FaqAccordion
          items={[...getFaq("documents", lang), ...getFaq("permit", lang)]}
          groupId="faq-shram"
          className="mt-4"
        />
      </section>
      <ReturnPolicy lang={lang} />
    </ServicePage>
  );
}
