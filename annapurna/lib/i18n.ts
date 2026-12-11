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
    "तपाईंको श्रम नवीकरण गर्ने समय भएको छ? टिकट काट्न गाह्रो भइरहेको छ? हामी तपाईंलाई सहयोग गर्न यहाँ छौं।",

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
  footerRegistration: "कम्पनी दर्ता नं.",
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
  calcOutOfRange: "यो क्याल्कुलेटर १८ वर्षदेखि ६४ वर्षमुनिका लागि हो। जन्म मिति जाँच्नुहोस् वा WhatsApp मा सोध्नुहोस्।",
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

  permitAge: "तपाईंको उमेर",
  permitCompany: "कम्पनी",
  permitTotal: "जम्मा लाग्ने रकम",
  permitTime: "लाग्ने समय",
  permitTimeNote: "सरकारी प्रणाली डाउन वा ढिलो भए बढी समय लाग्न सक्छ।",
  permitEmpty: "उमेर र कम्पनी छान्नुहोस्, रकम र समय यहीँ देखिन्छ।",
  permitError: "पहिले उमेर र कम्पनी दुवै छान्नुहोस्।",
  permitMessage: "नमस्कार, म श्रम स्वीकृति नवीकरण गर्न चाहन्छु।",
  permitMessageEnd: "कृपया आवश्यक कागजात र अर्को चरण बताइदिनुहोस्।",
  newApproval: "नयाँ श्रम गर्ने हो? WhatsApp मा सोध्नुहोस्",
  newApprovalMessage: "नमस्कार, म नयाँ श्रम स्वीकृतिबारे बुझ्न चाहन्छु।",

  bookFrom: "कहाँबाट",
  bookTo: "कहाँसम्म",
  bookChoose: "एयरपोर्ट छान्नुहोस्",
  bookOther: "अन्य एयरपोर्ट",
  bookOtherName: "सहर वा एयरपोर्टको नाम",
  bookSwap: "कहाँबाट र कहाँसम्म साट्नुहोस्",
  bookDate: "जाने मिति",
  bookReturnDate: "फर्कने मिति",
  bookPassengers: "यात्रु संख्या",
  bookTrip: "यात्राको प्रकार",
  bookOneWay: "एकतर्फी",
  bookRoundTrip: "दुईतर्फी",
  bookNote: "भाडा र सेवा शुल्क टिकट काट्नुअघि नै बताउँछौँ। तपाईंले हुन्छ भनेपछि मात्र टिकट काट्छौँ।",
  bookFromError: "कहाँबाट जाने, छान्नुहोस्",
  bookToError: "कहाँसम्म जाने, छान्नुहोस्",
  bookSameError: "जाने र पुग्ने एयरपोर्ट एउटै हुन सक्दैन",
  bookDateError: "आज वा त्यसपछिको मिति छान्नुहोस्",
  bookReturnError: "फर्कने मिति जाने मितिभन्दा अघिको हुन सक्दैन",
  bookMessage: "नमस्कार, मलाई यो यात्राको टिकटको भाडा चाहियो।",
  bookMessageEnd: "कृपया भाडा र सेवा शुल्क बताइदिनुहोस्।",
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
  heroQuestion: "Is it time to renew your labour approval? Need help booking a ticket? We are here to help.",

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
  footerRegistration: "Company registration no.",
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

  permitAge: "Your age",
  permitCompany: "Company",
  permitTotal: "Total you pay",
  permitTime: "Time needed",
  permitTimeNote: "It can take longer if the government system is down or slow.",
  permitEmpty: "Choose your age and company to see the amount and time here.",
  permitError: "First choose both your age and your company.",
  permitMessage: "Hello, I want to renew my labour approval.",
  permitMessageEnd: "Please tell me which documents you need and the next step.",
  newApproval: "Need a new labour approval? Ask us on WhatsApp",
  newApprovalMessage: "Hello, I would like to ask about a new labour approval.",

  bookFrom: "From",
  bookTo: "To",
  bookChoose: "Choose an airport",
  bookOther: "Another airport",
  bookOtherName: "City or airport name",
  bookSwap: "Swap from and to",
  bookDate: "Departure date",
  bookReturnDate: "Return date",
  bookPassengers: "Passengers",
  bookTrip: "Trip type",
  bookOneWay: "One way",
  bookRoundTrip: "Round trip",
  bookNote: "We tell you the fare and our service fee before we issue the ticket. We issue it only after you agree.",
  bookFromError: "Choose where you fly from",
  bookToError: "Choose where you fly to",
  bookSameError: "The two airports cannot be the same",
  bookDateError: "Choose today or a later date",
  bookReturnError: "The return date cannot be before the departure date",
  bookMessage: "Hello, I would like the ticket fare for this trip.",
  bookMessageEnd: "Please tell me the fare and your service fee.",
};

const DICTIONARIES: Localized<Dictionary> = { ne, en };

export function getDictionary(lang: Lang): Dictionary {
  return DICTIONARIES[lang];
}

/** Replaces `{name}` placeholders. Unknown names are left as they are. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
