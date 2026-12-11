import type { Localized } from "./i18n";

export interface Destination {
  name: Localized;
  flag: string;
}

export const DESTINATIONS: Destination[] = [
  { name: { ne: "कतार", en: "Qatar" }, flag: "🇶🇦" },
  { name: { ne: "साउदी अरब", en: "Saudi Arabia" }, flag: "🇸🇦" },
  { name: { ne: "यूएई (UAE)", en: "United Arab Emirates (UAE)" }, flag: "🇦🇪" },
  { name: { ne: "कुवेत", en: "Kuwait" }, flag: "🇰🇼" },
  { name: { ne: "बहराइन", en: "Bahrain" }, flag: "🇧🇭" },
  { name: { ne: "ओमान", en: "Oman" }, flag: "🇴🇲" },
  { name: { ne: "मलेसिया", en: "Malaysia" }, flag: "🇲🇾" },
  { name: { ne: "जापान", en: "Japan" }, flag: "🇯🇵" },
  { name: { ne: "दक्षिण कोरिया", en: "South Korea" }, flag: "🇰🇷" },
  { name: { ne: "इजरायल", en: "Israel" }, flag: "🇮🇱" },
  { name: { ne: "माल्दिभ्स", en: "Maldives" }, flag: "🇲🇻" },
  { name: { ne: "रोमानिया", en: "Romania" }, flag: "🇷🇴" },
  { name: { ne: "साइप्रस", en: "Cyprus" }, flag: "🇨🇾" },
  { name: { ne: "पोल्यान्ड", en: "Poland" }, flag: "🇵🇱" },
  { name: { ne: "पोर्चुगल", en: "Portugal" }, flag: "🇵🇹" },
  { name: { ne: "मरिसस", en: "Mauritius" }, flag: "🇲🇺" },
  { name: { ne: "सेसेल्स", en: "Seychelles" }, flag: "🇸🇨" },
];
