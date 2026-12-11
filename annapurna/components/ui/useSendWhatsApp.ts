"use client";

import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLang } from "./LangProvider";
import { useToast } from "./ToastProvider";
import { useCooldown } from "./useCooldown";

/** Opens WhatsApp with the message filled in. The customer still presses Send there. */
export function useSendWhatsApp() {
  const { t } = useLang();
  const { showToast } = useToast();
  const attempt = useCooldown();

  return function send(message: string) {
    if (!attempt()) {
      showToast(t.toastWait);
      return;
    }
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    showToast(t.toastWhatsApp);
  };
}
