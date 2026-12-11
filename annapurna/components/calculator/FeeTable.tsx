import { TriangleAlert } from "lucide-react";
import { FEE_GROUPS, formatNpr, SERVICE_CHARGE } from "@/lib/fees";
import { fill, getDictionary, type Lang } from "@/lib/i18n";

export function FeeTable({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <section id="fees" className="mx-auto max-w-5xl scroll-mt-40 px-4 pb-16 sm:px-6">
      <div className="rounded-2xl border border-black/8 bg-white p-5 sm:p-8">
        <h2 className="text-xl font-bold text-dark sm:text-2xl">{t.feeTitle}</h2>
        <p className="mt-1 text-sm text-dark/70">{t.feeIntro}</p>

        <table className="mt-5 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-black/15 align-bottom text-xs text-muted">
              <th scope="col" className="py-2 pr-3 font-semibold">
                {t.feeAge}
              </th>
              <th scope="col" className="px-2 py-2 text-right font-semibold">
                {t.calcSame}
              </th>
              <th scope="col" className="py-2 pl-2 text-right font-semibold">
                {t.calcChanged}
              </th>
            </tr>
          </thead>
          <tbody>
            {FEE_GROUPS.map((group) => (
              <tr key={group.id} className="border-b border-black/8">
                <th scope="row" className="py-3 pr-3 font-semibold text-dark">
                  {group.label[lang]}
                </th>
                <td className="px-2 py-3 text-right font-bold whitespace-nowrap text-dark">
                  {formatNpr(group.sameCompany)}
                </td>
                <td className="py-3 pl-2 text-right font-bold whitespace-nowrap text-dark">
                  {formatNpr(group.changedCompany)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-dark/80">
          <li>{fill(t.feeIncluded, { from: SERVICE_CHARGE.from, to: SERVICE_CHARGE.to })}</li>
          <li>{t.feeChangedMeaning}</li>
        </ul>

        {/* Red is kept for money matters only, so that it still stands out. */}
        <div className="mt-6 rounded-lg border border-secondary/30 bg-secondary/5 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 text-base font-bold text-secondary-dark">
            <TriangleAlert className="size-5 shrink-0" aria-hidden="true" />
            {t.payTitle}
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-dark/90">
            <li>{t.payCheck}</li>
            <li>{t.payStop}</li>
            <li>{t.payGovernment}</li>
          </ul>
          <a href="#refund" className="mt-3 inline-block py-1 text-sm font-semibold text-primary-dark underline">
            {t.payPolicy}
          </a>
        </div>
      </div>
    </section>
  );
}
