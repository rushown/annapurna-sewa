import { getDictionary, type Lang } from "@/lib/i18n";
import { getFaq } from "@/lib/site-content";
import { getSsfFaq } from "@/lib/ssf";
import { Faq } from "@/components/faq/Faq";
import { ServicePage } from "./ServicePage";

export function FaqPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage lang={lang} page="faq" title={t.faqTitle} intro={t.faqPageIntro}>
      <Faq
        categories={[
          { id: "permit", label: t.faqPermit, items: [...getFaq("documents", lang), ...getFaq("permit", lang)] },
          { id: "flight", label: t.faqFlight, items: getFaq("flight", lang) },
          { id: "ssf", label: t.faqSsf, items: getSsfFaq(lang) },
        ]}
      />
    </ServicePage>
  );
}
