"use client";

import { Check, Clock, FileText, Plane } from "lucide-react";
import { getFaq, PROCESSING_TIME, type Service } from "@/lib/site-content";
import { WHATSAPP_MESSAGES } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLang } from "@/components/ui/LangProvider";
import { useCooldown } from "@/components/ui/useCooldown";
import { useToast } from "@/components/ui/ToastProvider";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { FlightBookingModal } from "@/components/booking/FlightBookingModal";

const ICONS = {
  "file-contract": FileText,
  plane: Plane,
} as const;

export function ServiceCard({ service }: { service: Service }) {
  const { lang, t } = useLang();
  const attempt = useCooldown();
  const { showToast } = useToast();
  const Icon = ICONS[service.icon];

  return (
    <div className="flex flex-col rounded-2xl border border-black/8 bg-white p-6 sm:p-8">
      <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </div>
      <h3 className="font-nepali mt-4 text-xl font-bold text-dark">{service.title[lang]}</h3>
      <p className="font-nepali mt-1 text-sm text-muted">{service.subtitle[lang]}</p>

      <ul className="font-nepali mt-4 space-y-1.5 text-sm text-dark/80">
        {service.features[lang].map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check className="size-4 shrink-0 text-mountain" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>

      {service.showProcessingTime && (
        <div className="mt-5 rounded-xl bg-primary/5 p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold text-dark">
            <Clock className="size-4 text-primary" aria-hidden="true" />
            {t.timeTitle}
          </p>
          <dl className="mt-2 space-y-1.5 text-dark/80">
            <div className="flex justify-between gap-4">
              <dt>{t.timeSameCompany}</dt>
              <dd className="shrink-0 font-semibold text-dark">{PROCESSING_TIME.sameCompany[lang]}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{t.timeChanged}</dt>
              <dd className="shrink-0 font-semibold text-dark">{PROCESSING_TIME.changedCompanyOrNew[lang]}</dd>
            </div>
          </dl>
          <p className="mt-2 text-xs leading-relaxed text-muted">{t.timeNote}</p>
        </div>
      )}

      {service.showDocuments && (
        <div className="mt-5">
          <FaqAccordion items={getFaq("documents", lang)} groupId={`mini-faq-${service.id}`} />
        </div>
      )}

      <div className="mt-6 flex-1" />

      <p className="font-nepali text-sm text-dark/70">
        {service.question[lang]}
        <br />
        <span className="text-xs text-muted">{service.hint[lang]}</span>
      </p>

      {service.action === "flight-form" ? (
        <FlightBookingModal buttonLabel={service.button[lang]} />
      ) : (
        <button
          type="button"
          onClick={() => {
            if (!attempt()) {
              showToast(t.toastWait);
              return;
            }
            window.open(buildWhatsAppUrl(WHATSAPP_MESSAGES.workPermit), "_blank", "noopener,noreferrer");
            showToast(t.toastWhatsApp);
          }}
          className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
        >
          <WhatsAppIcon className="size-4" />
          {service.button[lang]}
        </button>
      )}
    </div>
  );
}
