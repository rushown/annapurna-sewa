import type { Lang, Localized } from "./i18n";

export interface Airport {
  /** IATA code, used as the id. */
  id: string;
  name: string;
  city: Localized;
  country: Localized;
}

export interface AirportGroup {
  label: Localized;
  airports: Airport[];
}

/** In the order customers see them, with the most used routes first. */
export const AIRPORT_GROUPS: AirportGroup[] = [
  {
    label: { ne: "नेपाल", en: "Nepal" },
    airports: [
      { id: "KTM", name: "Tribhuvan International Airport", city: { ne: "काठमाडौँ", en: "Kathmandu" }, country: { ne: "नेपाल", en: "Nepal" } },
      { id: "PKR", name: "Pokhara International Airport", city: { ne: "पोखरा", en: "Pokhara" }, country: { ne: "नेपाल", en: "Nepal" } },
      { id: "BWA", name: "Gautam Buddha International Airport", city: { ne: "भैरहवा", en: "Bhairahawa" }, country: { ne: "नेपाल", en: "Nepal" } },
    ],
  },
  {
    label: { ne: "खाडी र पश्चिम एसिया", en: "Gulf and West Asia" },
    airports: [
      { id: "DOH", name: "Hamad International Airport", city: { ne: "दोहा", en: "Doha" }, country: { ne: "कतार", en: "Qatar" } },
      { id: "DXB", name: "Dubai International Airport", city: { ne: "दुबई", en: "Dubai" }, country: { ne: "यूएई", en: "UAE" } },
      { id: "AUH", name: "Abu Dhabi International Airport", city: { ne: "अबुधाबी", en: "Abu Dhabi" }, country: { ne: "यूएई", en: "UAE" } },
      { id: "SHJ", name: "Sharjah International Airport", city: { ne: "शारजाह", en: "Sharjah" }, country: { ne: "यूएई", en: "UAE" } },
      { id: "RUH", name: "King Khalid International Airport", city: { ne: "रियाद", en: "Riyadh" }, country: { ne: "साउदी अरब", en: "Saudi Arabia" } },
      { id: "DMM", name: "King Fahd International Airport", city: { ne: "दम्माम", en: "Dammam" }, country: { ne: "साउदी अरब", en: "Saudi Arabia" } },
      { id: "JED", name: "King Abdulaziz International Airport", city: { ne: "जेद्दा", en: "Jeddah" }, country: { ne: "साउदी अरब", en: "Saudi Arabia" } },
      { id: "KWI", name: "Kuwait International Airport", city: { ne: "कुवेत सिटी", en: "Kuwait City" }, country: { ne: "कुवेत", en: "Kuwait" } },
      { id: "BAH", name: "Bahrain International Airport", city: { ne: "मनामा", en: "Manama" }, country: { ne: "बहराइन", en: "Bahrain" } },
      { id: "MCT", name: "Muscat International Airport", city: { ne: "मस्कट", en: "Muscat" }, country: { ne: "ओमान", en: "Oman" } },
      { id: "IST", name: "Istanbul Airport", city: { ne: "इस्तानबुल", en: "Istanbul" }, country: { ne: "टर्की", en: "Turkey" } },
    ],
  },
  {
    label: { ne: "एसिया", en: "Asia" },
    airports: [
      { id: "KUL", name: "Kuala Lumpur International Airport", city: { ne: "क्वालालम्पुर", en: "Kuala Lumpur" }, country: { ne: "मलेसिया", en: "Malaysia" } },
      { id: "DEL", name: "Indira Gandhi International Airport", city: { ne: "दिल्ली", en: "Delhi" }, country: { ne: "भारत", en: "India" } },
      { id: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport", city: { ne: "मुम्बई", en: "Mumbai" }, country: { ne: "भारत", en: "India" } },
      { id: "SIN", name: "Singapore Changi Airport", city: { ne: "सिङ्गापुर", en: "Singapore" }, country: { ne: "सिङ्गापुर", en: "Singapore" } },
      { id: "BKK", name: "Suvarnabhumi Airport", city: { ne: "बैंकक", en: "Bangkok" }, country: { ne: "थाइल्याण्ड", en: "Thailand" } },
      { id: "HKG", name: "Hong Kong International Airport", city: { ne: "हङकङ", en: "Hong Kong" }, country: { ne: "चीन", en: "China" } },
      { id: "ICN", name: "Incheon International Airport", city: { ne: "सियोल", en: "Seoul" }, country: { ne: "दक्षिण कोरिया", en: "South Korea" } },
      { id: "NRT", name: "Tokyo Narita International Airport", city: { ne: "टोकियो", en: "Tokyo" }, country: { ne: "जापान", en: "Japan" } },
      { id: "PEK", name: "Beijing Capital International Airport", city: { ne: "बेइजिङ", en: "Beijing" }, country: { ne: "चीन", en: "China" } },
      { id: "PVG", name: "Shanghai Pudong International Airport", city: { ne: "साङ्घाई", en: "Shanghai" }, country: { ne: "चीन", en: "China" } },
      { id: "CGK", name: "Soekarno-Hatta International Airport", city: { ne: "जकार्ता", en: "Jakarta" }, country: { ne: "इन्डोनेसिया", en: "Indonesia" } },
      { id: "MNL", name: "Ninoy Aquino International Airport", city: { ne: "मनिला", en: "Manila" }, country: { ne: "फिलिपिन्स", en: "Philippines" } },
      { id: "CMB", name: "Colombo Bandaranaike International Airport", city: { ne: "कोलम्बो", en: "Colombo" }, country: { ne: "श्रीलङ्का", en: "Sri Lanka" } },
      { id: "DAC", name: "Dhaka Hazrat Shahjalal International Airport", city: { ne: "ढाका", en: "Dhaka" }, country: { ne: "बङ्गलादेश", en: "Bangladesh" } },
      { id: "MLE", name: "Velana International Airport", city: { ne: "माले", en: "Malé" }, country: { ne: "माल्दिभ्स", en: "Maldives" } },
    ],
  },
  {
    label: { ne: "युरोप", en: "Europe" },
    airports: [
      { id: "LHR", name: "Heathrow Airport", city: { ne: "लन्डन", en: "London" }, country: { ne: "बेलायत", en: "UK" } },
      { id: "CDG", name: "Charles de Gaulle Airport", city: { ne: "पेरिस", en: "Paris" }, country: { ne: "फ्रान्स", en: "France" } },
      { id: "FRA", name: "Frankfurt Airport", city: { ne: "फ्रान्कफर्ट", en: "Frankfurt" }, country: { ne: "जर्मनी", en: "Germany" } },
      { id: "AMS", name: "Amsterdam Airport Schiphol", city: { ne: "एम्स्टर्डम", en: "Amsterdam" }, country: { ne: "नेदरल्यान्ड्स", en: "Netherlands" } },
      { id: "LIS", name: "Lisbon Airport", city: { ne: "लिस्बन", en: "Lisbon" }, country: { ne: "पोर्चुगल", en: "Portugal" } },
      { id: "WAW", name: "Warsaw Chopin Airport", city: { ne: "वार्सा", en: "Warsaw" }, country: { ne: "पोल्यान्ड", en: "Poland" } },
      { id: "OTP", name: "Bucharest Henri Coandă International Airport", city: { ne: "बुखारेस्ट", en: "Bucharest" }, country: { ne: "रोमानिया", en: "Romania" } },
      { id: "ZAG", name: "Zagreb Airport", city: { ne: "जाग्रेब", en: "Zagreb" }, country: { ne: "क्रोएसिया", en: "Croatia" } },
      { id: "MLA", name: "Malta International Airport", city: { ne: "माल्टा", en: "Malta" }, country: { ne: "माल्टा", en: "Malta" } },
      { id: "LCA", name: "Larnaca International Airport", city: { ne: "लार्नाका", en: "Larnaca" }, country: { ne: "साइप्रस", en: "Cyprus" } },
    ],
  },
  {
    label: { ne: "अमेरिका, क्यानडा र अस्ट्रेलिया", en: "America, Canada and Australia" },
    airports: [
      { id: "JFK", name: "John F. Kennedy International Airport", city: { ne: "न्युयोर्क", en: "New York" }, country: { ne: "अमेरिका", en: "USA" } },
      { id: "LAX", name: "Los Angeles International Airport", city: { ne: "लस एन्जलस", en: "Los Angeles" }, country: { ne: "अमेरिका", en: "USA" } },
      { id: "YYZ", name: "Toronto Pearson International Airport", city: { ne: "टोरन्टो", en: "Toronto" }, country: { ne: "क्यानडा", en: "Canada" } },
      { id: "YVR", name: "Vancouver International Airport", city: { ne: "भ्यानकुभर", en: "Vancouver" }, country: { ne: "क्यानडा", en: "Canada" } },
      { id: "SYD", name: "Sydney Kingsford Smith Airport", city: { ne: "सिड्नी", en: "Sydney" }, country: { ne: "अस्ट्रेलिया", en: "Australia" } },
      { id: "MEL", name: "Melbourne Airport", city: { ne: "मेलबर्न", en: "Melbourne" }, country: { ne: "अस्ट्रेलिया", en: "Australia" } },
    ],
  },
];

export const AIRPORTS: Airport[] = AIRPORT_GROUPS.flatMap((group) => group.airports);

export function airportLabel(airport: Airport, lang: Lang = "en"): string {
  return `${airport.city[lang]}, ${airport.country[lang]} (${airport.id})`;
}

export function getAirportById(id: string): Airport | undefined {
  return AIRPORTS.find((airport) => airport.id === id);
}
