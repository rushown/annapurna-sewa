import type { Localized } from "./i18n";

export interface Destination {
  name: Localized;
  flag: string;
  /** That country's visa or residence card, as the worker sends it for a renewal. */
  card: Localized;
}

export const DESTINATIONS: Destination[] = [
  {
    name: { ne: "कतार", en: "Qatar" },
    flag: "🇶🇦",
    card: {
      ne: "QID (कतार आइडी कार्ड) को दुवैतर्फको फोटो",
      en: "Both sides of your QID (Qatar ID card)",
    },
  },
  {
    name: { ne: "साउदी अरब", en: "Saudi Arabia" },
    flag: "🇸🇦",
    card: {
      ne: "इकामा (Iqama) को दुवैतर्फको फोटो",
      en: "Both sides of your Iqama",
    },
  },
  {
    name: { ne: "यूएई (UAE)", en: "United Arab Emirates (UAE)" },
    flag: "🇦🇪",
    card: {
      ne: "भिसा वा Emirates ID को दुवैतर्फको फोटो",
      en: "Your visa, or both sides of your Emirates ID",
    },
  },
  {
    name: { ne: "कुवेत", en: "Kuwait" },
    flag: "🇰🇼",
    card: {
      ne: "Civil ID कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your Civil ID card",
    },
  },
  {
    name: { ne: "बहराइन", en: "Bahrain" },
    flag: "🇧🇭",
    card: {
      ne: "भिसा र CPR कार्डको दुवैतर्फको फोटो",
      en: "Your visa, and both sides of your CPR card",
    },
  },
  {
    name: { ne: "ओमान", en: "Oman" },
    flag: "🇴🇲",
    card: {
      ne: "भिसा वा रेसिडेन्ट कार्ड (Resident Card) को दुवैतर्फको फोटो",
      en: "Your visa, or both sides of your Resident Card",
    },
  },
  {
    name: { ne: "मलेसिया", en: "Malaysia" },
    flag: "🇲🇾",
    card: {
      ne: "पासपोर्टमा टाँसिएको भिसा स्टिकर (PLKS) को फोटो",
      en: "The visa sticker (PLKS) in your passport",
    },
  },
  {
    name: { ne: "जापान", en: "Japan" },
    flag: "🇯🇵",
    card: {
      ne: "रेसिडेन्स कार्ड (Zairyu Card) को दुवैतर्फको फोटो",
      en: "Both sides of your Residence Card (Zairyu card)",
    },
  },
  {
    name: { ne: "दक्षिण कोरिया", en: "South Korea" },
    flag: "🇰🇷",
    card: {
      ne: "ARC (Alien Registration Card) को दुवैतर्फको फोटो",
      en: "Both sides of your ARC (Alien Registration Card)",
    },
  },
  {
    name: { ne: "इजरायल", en: "Israel" },
    flag: "🇮🇱",
    card: {
      ne: "पासपोर्टमा भएको वर्क भिसा (B/1) को फोटो",
      en: "The work visa (B/1) in your passport",
    },
  },
  {
    name: { ne: "माल्दिभ्स", en: "Maldives" },
    flag: "🇲🇻",
    card: {
      ne: "वर्क भिसा वा वर्क परमिट कार्डको फोटो",
      en: "Your work visa or work permit card",
    },
  },
  {
    name: { ne: "रोमानिया", en: "Romania" },
    flag: "🇷🇴",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "साइप्रस", en: "Cyprus" },
    flag: "🇨🇾",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "पोल्यान्ड", en: "Poland" },
    flag: "🇵🇱",
    card: {
      ne: "रेसिडेन्स कार्ड (Karta Pobytu) वा भिसाको फोटो",
      en: "Your residence card (Karta Pobytu) or visa",
    },
  },
  {
    name: { ne: "पोर्चुगल", en: "Portugal" },
    flag: "🇵🇹",
    card: {
      ne: "रेसिडेन्स कार्ड (Título de Residência) को दुवैतर्फको फोटो",
      en: "Both sides of your residence card (Título de Residência)",
    },
  },
  {
    name: { ne: "मरिसस", en: "Mauritius" },
    flag: "🇲🇺",
    card: {
      ne: "वर्क परमिट वा अकुपेसन परमिटको फोटो",
      en: "Your work permit or occupation permit",
    },
  },
  {
    name: { ne: "सेसेल्स", en: "Seychelles" },
    flag: "🇸🇨",
    card: {
      ne: "GOP (Gainful Occupation Permit) को फोटो",
      en: "Your GOP (Gainful Occupation Permit)",
    },
  },
];
