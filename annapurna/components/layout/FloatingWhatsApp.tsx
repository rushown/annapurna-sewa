"use client";

import { WHATSAPP_MESSAGES } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLang } from "@/components/ui/LangProvider";
import { useCooldown } from "@/components/ui/useCooldown";
import { useToast } from "@/components/ui/ToastProvider";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsApp() {
  const { t } = useLang();
  const attempt = useCooldown();
  const { showToast } = useToast();

  return (
    <button
      type="button"
      aria-label={t.whatsAppLabel}
      onClick={() => {
        if (!attempt()) {
          showToast(t.toastWait);
          return;
        }
        window.open(buildWhatsAppUrl(WHATSAPP_MESSAGES.general), "_blank", "noopener,noreferrer");
        showToast(t.toastWhatsApp);
      }}
      className="fixed bottom-0 right-0 z-40 flex h-14 w-1/2 items-center justify-center gap-2 bg-[#25D366] text-sm font-semibold text-white sm:bottom-6 sm:right-6 sm:size-14 sm:rounded-full sm:shadow-brand sm:transition-transform sm:hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <WhatsAppIcon className="size-5 sm:size-7" />
      <span className="sm:hidden">WhatsApp</span>
    </button>
  );
}
