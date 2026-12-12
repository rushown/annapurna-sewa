import { getDictionary, type Lang } from "@/lib/i18n";
import { SsfSection } from "@/components/ssf/SsfSection";
import { ServicePage } from "./ServicePage";

export function SsfPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="ssf"
      title={t.ssfTitle}
      intro={t.ssfPageIntro}
    >
      <SsfSection />
    </ServicePage>
  );
}
