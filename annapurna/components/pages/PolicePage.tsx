import { getDictionary, type Lang } from "@/lib/i18n";
import { PoliceCard } from "@/components/services/PoliceCard";
import { ServicePage } from "./ServicePage";

export function PolicePage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="police"
      title={t.policeTitle}
      intro={t.policePageIntro}
    >
      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <PoliceCard />
      </div>
    </ServicePage>
  );
}
