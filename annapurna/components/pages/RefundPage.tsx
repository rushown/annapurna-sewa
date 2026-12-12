import { getDictionary, type Lang } from "@/lib/i18n";
import { ReturnPolicy } from "@/components/policy/ReturnPolicy";
import { ServicePage } from "./ServicePage";

export function RefundPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage lang={lang} page="refund" title={t.refundPageTitle} intro={t.refundPageIntro}>
      <ReturnPolicy lang={lang} />
    </ServicePage>
  );
}
