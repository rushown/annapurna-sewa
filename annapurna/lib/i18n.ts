// Nepali lives at the root path, English under /en. Both render the same
// components; only the strings below and the files in content/ differ.

export const LANGS = ["ne", "en"] as const;
export type Lang = (typeof LANGS)[number];
export type Localized<T = string> = Record<Lang, T>;

export const PATHS = {
  home: { ne: "/", en: "/en" },
  notices: { ne: "/suchana", en: "/en/suchana" },
} as const satisfies Record<string, Localized>;

const ne = {
  businessName: "अन्नपूर्ण सेवा",
  tagline: "व्यावसायिक सेवाका लागि तपाईंको भरपर्दो साथी",
  headerTagline: "Annapurna Sewa · व्यावसायिक सेवा",
  switchLanguage: "View this page in English",
  welcome: "अन्नपूर्ण सेवामा स्वागत छ",

  notice: "सूचना",
  important: "महत्त्वपूर्ण",
  show: "देखाउनुहोस्",
  hide: "लुकाउनुहोस्",
  open: "हेर्नुहोस्",
  allNotices: "सबै सूचना हेर्नुहोस्",
  noticesTitle: "सूचनाहरू",
  noticesIntro: "श्रम स्वीकृति, टिकट र हाम्रा सेवासम्बन्धी सूचनाहरू। नयाँ सूचना सबैभन्दा माथि छ।",
  noNotices: "अहिले कुनै सूचना छैन।",
  backHome: "मुख्य पेजमा फर्कनुहोस्",

  promiseTitle: "पहिले हामी सिकाउँछौँ, तपाईं आफैँ गर्न सक्नुहुन्छ।",
  promiseText: "आफैँ गर्न नसक्नेलाई मात्र सामान्य सेवा सहजीकरण शुल्कमा सहयोग गर्छौँ।",
  promiseFees: "शुल्क पहिल्यै हेर्नुहोस्",

  heroTitle: "वैदेशिक रोजगार एपसँग आबद्ध संस्था",
  partnerNote: "वैदेशिक रोजगार एप साझा सवाल मिडियाद्वारा सञ्चालित निजी एप हो। यो र अन्नपूर्ण सेवा सरकारी निकाय होइनन्।",
  heroSubtitle: "व्यावसायिक सेवाका लागि तपाईंको भरपर्दो साथी",
  heroPre: "",
  heroService1: "श्रम नवीकरण सहजीकरण",
  heroMid: " र ",
  heroService2: "हवाई टिकट बुकिङ",
  heroPost: "मा छिटो, भरपर्दो र उत्कृष्ट सेवा, न्यूनतम सेवा सहजीकरण शुल्कमा।",
  heroQuestion:
    "तपाईंको श्रम नवीकरण गर्ने समय भएको छ? सस्तो टिकट खोज्दै हुनुहुन्छ? हामी तपाईंलाई सहयोग गर्न यहाँ छौं।",

  timeTitle: "कति समय लाग्छ?",
  timeSameCompany: "कम्पनी उही भए",
  timeChanged: "कम्पनी परिवर्तन वा नयाँ श्रम भए",
  timeNote: "सरकारी प्रणाली नियमित चलेको अवस्थामा। प्रणाली डाउन वा ढिलो भए बढी समय लाग्न सक्छ।",

  statCountries: "देशमा सेवा",
  statAppDownloads: "हामी आबद्ध वैदेशिक रोजगार एपको डाउनलोड",
  statYears: "वर्षको अनुभव",
  statTikTok: "TikTok फलोअर",

  teamLabel: "हाम्रो टिम",
  teamTitle: "अन्नपूर्ण सेवाका सदस्यहरू",
  teamNote: "तपाईंको कामप्रति समर्पित टिम",

  faqTitle: "बारम्बार सोधिने प्रश्नहरू",
  faqCategory: "प्रश्नको विषय",
  faqPermit: "श्रम नवीकरण",
  faqFlight: "हवाई टिकट",

  footerTagline: "व्यावसायिक सेवा • भरपर्दो र विश्वसनीय",
  footerOnlineHours: "अनलाइन सेवा: हप्ताको ७ दिनै",
  footerOfficeHours: "कार्यालय: आइतबार–शुक्रबार, बिहान १० – दिउँसो ४ बजे",
  footerFollow: "हाम्रो आधिकारिक पेज:",
  footerWhatsApp: "WhatsApp मा सम्पर्क गर्नुहोस्",
  footerResponse: "छिटो जवाफ • व्यावसायिक सेवा",
  rights: "सर्वाधिकार सुरक्षित।",

  whatsAppLabel: "WhatsApp मा सम्पर्क गर्नुहोस्",
  toastWait: "कृपया एकछिन पर्खेर फेरि थिच्नुहोस्",
  toastWhatsApp: "WhatsApp खुल्दैछ। त्यहाँ Send थिचेर सन्देश पठाउनुहोस्।",

  calcButton: "शुल्क क्याल्कुलेटर",
  calcTitle: "श्रम स्वीकृति शुल्क क्याल्कुलेटर",
  calcClose: "क्याल्कुलेटर बन्द गर्नुहोस्",
  calcBy: "हिसाब गर्ने तरिका",
  calcByGroup: "उमेर समूहबाट",
  calcByDate: "जन्ममितिबाट",
  calcGroup: "आफ्नो उमेर समूह छान्नुहोस्",
  calcDate: "जन्म मिति (A.D.)",
  calcDateHint: "पासपोर्टमा लेखिएको जन्म मिति राख्नुहोस्।",
  calcYourAge: "तपाईंको उमेर: {years} वर्ष {months} महिना",
  calcSame: "कम्पनी उही",
  calcSameHint: "पहिला श्रम गरेकै कम्पनी",
  calcChanged: "कम्पनी परिवर्तन",
  calcChangedHint: "फरक कम्पनी वा नाम परिवर्तन",
  calcOutOfRange: "यो क्याल्कुलेटर १८ वर्षदेखि ६४ वर्ष मुनिका लागि हो। जन्म मिति जाँच्नुहोस् वा WhatsApp मा सोध्नुहोस्।",
  calcWhatsAppMessage: "नमस्कार सर, म श्रम स्वीकृति नवीकरणको शुल्क सम्बन्धमा सम्पर्क गरेको हुँ।",

  feeTitle: "श्रम नवीकरणको कुल शुल्क",
  feeIntro: "तपाईंले तिर्ने जम्मा रकम, नेपाली रुपैयाँमा।",
  feeAge: "उमेर",
  payTitle: "पैसा पठाउनुअघि पढ्नुहोस्",
  payCheck: "तपाईंको काम नवीकरण हो कि नयाँ श्रम, पहिले हामीसँग पक्का गर्नुहोस्।",
  payStop: "पैसा पठाएपछि आफैँले काम रोके रु ४५० काटेर बाँकी फिर्ता हुन्छ।",
  payGovernment: "सरकारी प्रणालीमा तिरिसकेको रकम हामीले फिर्ता गर्न सक्दैनौँ।",
  payPolicy: "पूरा रिफन्ड नीति हेर्नुहोस्",
  feeIncluded: "सबै शुल्क यसैमा समावेश छ, थप तिर्नु पर्दैन। यसमा हाम्रो सेवा सहजीकरण शुल्क रु {from} देखि {to} मात्र हो।",
  feeChangedMeaning:
    "“कम्पनी परिवर्तन” भन्नाले पहिला श्रम गरेको भन्दा फरक कम्पनी, वा कम्पनीको नाम परिवर्तन भएको अवस्था बुझिन्छ।",

  bookTitle: "हवाई टिकट बुकिङ",
  bookClose: "बन्द गर्नुहोस्",
  bookFrom: "कहाँबाट",
  bookFromHint: "जस्तै Kathmandu",
  bookTo: "कहाँसम्म",
  bookToHint: "जस्तै Doha",
  bookDate: "यात्रा गर्ने मिति",
  bookPassengers: "यात्रु संख्या",
  bookPassengerOne: "जना",
  bookPassengerMany: "जना",
  bookPassengerMore: "(सम्पर्क गर्नुहोस्)",
  bookTrip: "यात्राको प्रकार",
  bookOneWay: "एकतर्फी",
  bookRoundTrip: "दुईतर्फी",
  bookSubmit: "WhatsApp बाट अनुरोध पठाउनुहोस्",
  bookNoAirport: "एयरपोर्ट भेटिएन। अंग्रेजीमा लेखेर खोज्नुहोस्।",
  bookFromError: "कहाँबाट जाने एयरपोर्ट छान्नुहोस्",
  bookToError: "कहाँ जाने एयरपोर्ट छान्नुहोस्",
  bookSameError: "जाने र पुग्ने एयरपोर्ट एउटै हुन सक्दैन",
  bookDateError: "आज वा त्यसपछिको मिति छान्नुहोस्",
};

export type Dictionary = typeof ne;

const en: Dictionary = {
  businessName: "Annapurna Sewa",
  tagline: "Your Trusted Partner for Professional Services",
  headerTagline: "अन्नपूर्ण सेवा · Professional Business Services",
  switchLanguage: "यो पेज नेपालीमा हेर्नुहोस्",
  welcome: "Welcome to Annapurna Sewa",

  notice: "Notice",
  important: "Important",
  show: "Show",
  hide: "Hide",
  open: "Open",
  allNotices: "See all notices",
  noticesTitle: "Notices",
  noticesIntro: "Notices about labour approvals, tickets and our services. The newest is at the top.",
  noNotices: "There are no notices right now.",
  backHome: "Back to the home page",

  promiseTitle: "First we teach you, so you can do it yourself.",
  promiseText: "If you cannot do it on your own, we help for a small service facilitation fee.",
  promiseFees: "See the fees first",

  heroTitle: "Partner of the Baideshik Rojgar App",
  partnerNote:
    "Baideshik Rojgar is a private app run by Sajha Sabal Media. Neither the app nor Annapurna Sewa is a government body.",
  heroSubtitle: "Your Trusted Partner for Professional Services",
  heroPre: "Get expert assistance with ",
  heroService1: "Work Permit Renewal",
  heroMid: " and ",
  heroService2: "Flight Ticket Booking",
  heroPost: ". Fast, reliable service at a minimal service facilitation fee.",
  heroQuestion: "Is it time to renew your labour approval? Looking for a cheap ticket? We are here to help.",

  timeTitle: "How long does it take?",
  timeSameCompany: "Same company",
  timeChanged: "Company change or new approval",
  timeNote: "When the government system is running normally. It can take longer if the system is down or slow.",

  statCountries: "Countries Served",
  statAppDownloads: "Downloads of our partner app, Baideshik Rojgar",
  statYears: "Years Experience",
  statTikTok: "TikTok followers",

  teamLabel: "Our Team",
  teamTitle: "Meet the people behind Annapurna Sewa",
  teamNote: "Dedicated professionals committed to your success",

  faqTitle: "Frequently Asked Questions",
  faqCategory: "FAQ category",
  faqPermit: "Work Permit Renewal",
  faqFlight: "Flight Tickets",

  footerTagline: "Professional Business Services • Reliable & Trustworthy",
  footerOnlineHours: "Online service: 7 days a week",
  footerOfficeHours: "Office: Sunday–Friday, 10 AM – 4 PM",
  footerFollow: "Our official pages:",
  footerWhatsApp: "Contact us on WhatsApp",
  footerResponse: "Quick Response • Professional Service",
  rights: "All rights reserved.",

  whatsAppLabel: "Contact on WhatsApp",
  toastWait: "Please wait a moment and try again",
  toastWhatsApp: "Opening WhatsApp. Press Send there to send your message.",

  calcButton: "Fee Calculator",
  calcTitle: "Work Permit Fee Calculator",
  calcClose: "Close calculator",
  calcBy: "Calculate by",
  calcByGroup: "By age group",
  calcByDate: "By birth date",
  calcGroup: "Choose your age group",
  calcDate: "Birth date",
  calcDateHint: "Use the birth date in your passport.",
  calcYourAge: "Your age: {years} years {months} months",
  calcSame: "Same company",
  calcSameHint: "The company on your last approval",
  calcChanged: "Company changed",
  calcChangedHint: "A different company or a new name",
  calcOutOfRange: "This calculator covers ages 18 to under 64. Check the birth date or ask us on WhatsApp.",
  calcWhatsAppMessage: "Hello, I am contacting you about the work permit renewal fee.",

  feeTitle: "Total Work Permit Renewal Fee",
  feeIntro: "The full amount you pay, in Nepali rupees.",
  feeAge: "Age",
  payTitle: "Read this before you pay",
  payCheck: "First check with us whether you need a renewal or a new labour approval.",
  payStop: "If you stop the work yourself after paying, NPR 450 is deducted and the rest is refunded.",
  payGovernment: "We cannot refund money already paid into the government system.",
  payPolicy: "See the full refund policy",
  feeIncluded: "Everything is included and there is nothing extra to pay. Our service facilitation fee within it is only NPR {from} to {to}.",
  feeChangedMeaning:
    "“Company changed” means a different company from your last approval, or a change in the company’s name.",

  bookTitle: "Flight Ticket Booking",
  bookClose: "Close",
  bookFrom: "Departure From",
  bookFromHint: "e.g., Kathmandu, Nepal",
  bookTo: "Destination To",
  bookToHint: "e.g., Doha, Qatar",
  bookDate: "Preferred Travel Date",
  bookPassengers: "Passengers",
  bookPassengerOne: "Passenger",
  bookPassengerMany: "Passengers",
  bookPassengerMore: "(Contact us)",
  bookTrip: "Trip Type",
  bookOneWay: "One Way",
  bookRoundTrip: "Round Trip",
  bookSubmit: "Send Request via WhatsApp",
  bookNoAirport: "No airports found",
  bookFromError: "Please select a departure airport",
  bookToError: "Please select an arrival airport",
  bookSameError: "Departure and arrival airports cannot be the same",
  bookDateError: "Please choose today or a future date",
};

const DICTIONARIES: Localized<Dictionary> = { ne, en };

export function getDictionary(lang: Lang): Dictionary {
  return DICTIONARIES[lang];
}

/** Replaces `{name}` placeholders. Unknown names are left as they are. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
