import type { Lang } from "@/lib/i18n";
import { getHomeNotice, getNotices, toNoticeView } from "@/lib/notices";
import { buildJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { FeeTable } from "@/components/calculator/FeeTable";
import { NoticeBar } from "@/components/notice/NoticeBar";
import { WelcomeOverlay } from "@/components/welcome/WelcomeOverlay";
import { FlagsMarquee } from "@/components/marquee/FlagsMarquee";
import { PromiseBand } from "@/components/hero/PromiseBand";
import { Hero } from "@/components/hero/Hero";
import { Services } from "@/components/services/Services";
import { SsfSection } from "@/components/ssf/SsfSection";
import { Stats } from "@/components/stats/Stats";
import { Team } from "@/components/team/Team";
import { Faq } from "@/components/faq/Faq";
import { ReturnPolicy } from "@/components/policy/ReturnPolicy";
import { Footer } from "@/components/footer/Footer";

export function HomePage({ lang }: { lang: Lang }) {
  const notice = getHomeNotice(getNotices());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }} />
      <WelcomeOverlay />
      <Header lang={lang} page="home" />
      <main>
        <PromiseBand lang={lang} />
        {notice && <NoticeBar notice={toNoticeView(notice, lang)} />}
        <FlagsMarquee lang={lang} />
        <Hero lang={lang} />
        <Services />
        <FeeTable lang={lang} />
        <SsfSection />
        <Stats />
        <Team lang={lang} />
        <Faq />
        <ReturnPolicy lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
