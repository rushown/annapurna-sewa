import { CheckCircle2, Info, Landmark, ShieldCheck, TriangleAlert } from "lucide-react";
import { RETURN_POLICY } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";

const TONE_CLASSES: Record<string, { border: string; icon: string; iconColor: string }> = {
  success: { border: "border-mountain", icon: "success", iconColor: "text-mountain" },
  warning: { border: "border-accent", icon: "warning", iconColor: "text-accent" },
  info: { border: "border-primary", icon: "info", iconColor: "text-primary" },
};

const TONE_ICONS = {
  success: CheckCircle2,
  warning: TriangleAlert,
  info: Landmark,
} as const;

export function ReturnPolicy({ lang }: { lang: Lang }) {
  return (
    <section id="refund" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6">
      <Reveal>
        <div className="rounded-3xl border border-black/8 bg-white p-6 sm:p-10">
          <div className="flex flex-col items-center text-center">
            <ShieldCheck className="size-8 text-primary" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold text-dark sm:text-2xl">{RETURN_POLICY.title[lang]}</h2>
            <p className="mt-2 text-sm text-muted">{RETURN_POLICY.subtitle[lang]}</p>
          </div>

          <div className="mt-8 rounded-lg border border-primary/25 bg-primary/5 p-5">
            <h3 className="text-sm font-bold text-dark">{RETURN_POLICY.before.title[lang]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-dark/80">{RETURN_POLICY.before.text[lang]}</p>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {RETURN_POLICY.cards.map((card) => {
              const tone = TONE_CLASSES[card.tone]!;
              const ToneIcon = TONE_ICONS[card.tone];
              return (
                <div key={card.badge.en} className={`rounded-lg border-l-4 bg-light p-5 ${tone.border}`}>
                  <div className={`flex items-center gap-2 text-sm font-bold ${tone.iconColor}`}>
                    <ToneIcon className="size-4 shrink-0" aria-hidden="true" />
                    {card.badge[lang]}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-dark/80">{card.text[lang]}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-lg border border-secondary/30 bg-secondary/5 p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-secondary-dark">
              <TriangleAlert className="size-4 shrink-0" aria-hidden="true" />
              {RETURN_POLICY.afterGovernmentPayment.title[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-dark/80">
              {RETURN_POLICY.afterGovernmentPayment.text[lang]}
            </p>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted">
            <Info className="size-3.5 shrink-0" aria-hidden="true" />
            {RETURN_POLICY.note[lang]}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
