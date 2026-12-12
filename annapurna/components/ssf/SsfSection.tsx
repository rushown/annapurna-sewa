"use client";

import { AlertTriangle, HelpCircle } from "lucide-react";
import { getSsfFaq } from "@/lib/ssf";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { useLang } from "@/components/ui/LangProvider";
import { Reveal } from "@/components/ui/Reveal";
import { KycCard } from "./KycCard";

export function SsfSection() {
  const { lang, t } = useLang();

  return (
    <section id="ssf" aria-labelledby="ssf-title" className="mx-auto max-w-5xl scroll-mt-40 px-4 pb-16 sm:px-6">
      <h2 id="ssf-title" className="text-center text-2xl font-bold text-dark sm:text-3xl">
        {t.ssfTitle}
      </h2>
      <p className="mt-2 text-center text-base text-dark/80">{t.ssfIntro}</p>

      <div className="mx-auto mt-6 max-w-3xl rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 sm:p-5">
        <p className="flex items-center gap-2 text-base font-bold text-dark">
          <AlertTriangle className="size-5 shrink-0 text-amber-600" aria-hidden="true" />
          {t.ssfAlertTitle}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-dark/80">{t.ssfAlert}</p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal variant="left">
          <KycCard />
        </Reveal>
        <Reveal variant="right">
          <div className="h-full rounded-2xl border-2 border-primary/30 bg-primary/5 p-5 sm:p-6">
            <h3 className="flex items-center gap-3 text-xl font-bold text-dark">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <HelpCircle className="size-5" aria-hidden="true" />
              </span>
              {t.ssfFaqTitle}
            </h3>
            <FaqAccordion items={getSsfFaq(lang)} groupId="faq-ssf" className="mt-4" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
