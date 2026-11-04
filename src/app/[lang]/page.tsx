import { WhatsappIcon } from "@/components/Cta";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Portfolio } from "@/components/Portfolio";
import { Clients, Fabrics, Faq, FinalCta, Finished, Footer, Hero, Process, Reviews, Services, WhyUs } from "@/components/Sections";
import { whatsappUrl } from "@/config/business";
import { getDict, hasLocale } from "@/i18n";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDict(locale);
  const props = { locale, dict };

  return (
    <>
      <JsonLd {...props} />
      <Header {...props} />
      <main id="main">
        <Hero {...props} />
        <Portfolio {...props} />
        <Finished {...props} />
        <Services {...props} />
        <Clients {...props} />
        <WhyUs {...props} />
        <Process {...props} />
        <Fabrics {...props} />
        <Reviews {...props} />
        <Faq {...props} />
        <FinalCta {...props} />
        <a
          href={whatsappUrl(dict.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.floating}
          data-track="click_whatsapp"
          data-location="floating"
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex size-14 items-center justify-center rounded-full bg-forest text-ivory shadow-lg ring-2 ring-ivory/70 transition-transform hover:scale-105"
        >
          <WhatsappIcon className="size-7" />
        </a>
      </main>
      <Footer {...props} />
    </>
  );
}
