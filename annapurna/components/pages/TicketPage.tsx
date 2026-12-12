import { getDictionary, type Lang } from "@/lib/i18n";
import { getFaq } from "@/lib/site-content";
import { FlightCard } from "@/components/booking/FlightCard";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { ServicePage } from "./ServicePage";

export function TicketPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="ticket"
      title={t.ticketPageTitle}
      intro={t.ticketPageIntro}
    >
      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6">
        <FlightCard />
      </div>
      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-xl font-bold text-dark sm:text-2xl">
          {t.faqTitle}
        </h2>
        <FaqAccordion
          items={getFaq("flight", lang)}
          groupId="faq-ticket"
          className="mt-4"
        />
      </section>
    </ServicePage>
  );
}
