import { getDictionary, type Lang } from "@/lib/i18n";
import { NewShramCard } from "@/components/services/NewShramCard";
import { ServicePage } from "./ServicePage";

export function NewShramPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="newShram"
      title={t.newShramTitle}
      intro={t.newShramPageIntro}
    >
      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <NewShramCard />
      </div>
    </ServicePage>
  );
}
