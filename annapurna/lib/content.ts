// Stats, team and refund policy. Notices, services and FAQ live in content/.

import type { Localized } from "./i18n";

// Only figures that a visitor can check. App downloads: Google Play listing of
// Baideshik Rojgar. TikTok: followers of TIKTOK_URL. Both seen December 2026.
export const STATS = [
  { icon: "globe-americas", value: 17, suffix: "", label: "statCountries" },
  { icon: "download", value: 1000000, suffix: "+", label: "statAppDownloads" },
  { icon: "award", value: 2, suffix: "+", label: "statYears" },
  { icon: "users", value: 19000, suffix: "+", label: "statTikTok" },
] as const;

export const TEAM = [
  {
    name: { ne: "सुरज अधिकारी", en: "Suraj Adhikari" },
    role: { ne: "सह-संस्थापक तथा सञ्चालन", en: "Co-founder & Operations" },
    initials: "SA",
    accent: "blue",
  },
  {
    name: { ne: "सबिता अधिकारी", en: "Sabita Adhikari" },
    role: { ne: "ग्राहक सम्बन्ध", en: "Client Relations" },
    initials: "SA",
    accent: "teal",
  },
  {
    name: { ne: "रोशनी लामिछाने", en: "Roshani Lamichane" },
    role: { ne: "कागजात प्रशोधन", en: "Document Processing" },
    initials: "RL",
    accent: "amber",
  },
] as const;

interface PolicyCard {
  tone: "success" | "warning" | "info";
  badge: Localized;
  text: Localized;
}

export const RETURN_POLICY: { title: Localized; subtitle: Localized; cards: PolicyCard[]; note: Localized } = {
  title: { ne: "रिफन्ड नीति — अन्नपूर्ण सेवा प्रा. लि.", en: "Refund Policy — Annapurna Sewa Pvt. Ltd." },
  subtitle: { ne: "पारदर्शी र निष्पक्ष रिफन्ड नीति", en: "Transparent, fair, and customer-first refund policy" },
  cards: [
    {
      tone: "success",
      badge: { ne: "हाम्रो गल्ती भएमा", en: "Our Mistake" },
      text: {
        ne: "सेवा दिँदा हाम्रो टिमबाट कुनै गल्ती भएमा सेवा सहजीकरण शुल्क पूरै फिर्ता गर्छौं।",
        en: "If our team makes an error while providing a service, we refund the full service facilitation fee.",
      },
    },
    {
      tone: "warning",
      badge: { ne: "ग्राहकको गल्ती भएमा", en: "Customer Error" },
      text: {
        ne: "ग्राहकले जानाजानी वा गलत जानकारी दिएका कारण समस्या भएमा रु २५० काटेर बाँकी रकम फिर्ता हुन्छ।",
        en: "If the issue is caused intentionally or due to incorrect information by the customer, NPR 250 will be deducted and the remaining balance refunded.",
      },
    },
    {
      tone: "info",
      badge: { ne: "फिर्ता गर्ने तरिका", en: "Refund Method" },
      text: {
        ne: "रकम जुन खाताबाट भुक्तानी भएको हो, त्यही खातामा मात्र फिर्ता हुन्छ।",
        en: "The refund amount will only be transferred to the same account from which the original payment was made.",
      },
    },
  ],
  note: {
    ne: "यो नीति अन्नपूर्ण सेवाका सबै सेवामा लागू हुन्छ।",
    en: "This policy applies to all services provided by Annapurna Sewa.",
  },
};
