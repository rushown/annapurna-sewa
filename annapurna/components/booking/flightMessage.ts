import { getDictionary, type Lang } from "@/lib/i18n";

export interface FlightRequest {
  from: string;
  to: string;
  /** `YYYY-MM-DD` */
  travelDate: string;
  /** `YYYY-MM-DD`, for a round trip only. */
  returnDate?: string;
  passengers: string;
}

/** "Sunday, 20 December 2026", without a time zone moving it to another day. */
function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function buildFlightMessage(request: FlightRequest, lang: Lang): string {
  const t = getDictionary(lang);
  return [
    t.bookMessage,
    "",
    `• ${t.bookFrom}: ${request.from}`,
    `• ${t.bookTo}: ${request.to}`,
    `• ${t.bookTrip}: ${request.returnDate ? t.bookRoundTrip : t.bookOneWay}`,
    `• ${t.bookDate}: ${formatDate(request.travelDate)}`,
    ...(request.returnDate ? [`• ${t.bookReturnDate}: ${formatDate(request.returnDate)}`] : []),
    `• ${t.bookPassengers}: ${request.passengers}`,
    "",
    t.bookMessageEnd,
  ].join("\n");
}
