import { business } from "@/config/business";
import { clientGroups } from "@/content/clients";
import { priceGroups } from "@/content/prices";
import { reviews } from "@/content/reviews";
import { works } from "@/content/works";
import type { Locale } from "@/i18n";
import type { Dict } from "@/i18n/ru";
import { MapPin, Phone, Plus } from "lucide-react";
import Image from "next/image";
import { BeforeAfter } from "./BeforeAfter";
import { Cta, WhatsappCta } from "./Cta";
import logo from "../../public/brand/logo.png";

type SectionProps = { locale: Locale; dict: Dict };

const heroWork = works.find((work) => work.slug === "sofa-orange")!;

const heading = "font-display text-5xl leading-none font-medium lg:text-7xl";

export function Hero({ locale, dict }: SectionProps) {
  const t = dict.hero;
  return (
    <section className="grid lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[5fr_7fr]">
      <div className="page-x flex flex-col justify-center py-10 lg:ml-auto lg:max-w-[38rem] lg:py-16">
        <h1>
          <span className="block font-display text-5xl leading-[0.95] font-medium sm:text-7xl xl:text-8xl">{t.title}</span>
          <span className="mt-5 block text-lg font-semibold text-umber sm:text-xl">{t.subtitle}</span>
        </h1>
        <p className="mt-4 max-w-md">{t.text}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <WhatsappCta message={dict.whatsappMessage} location="hero">
            {dict.cta.estimate}
          </WhatsappCta>
          <Cta href="#portfolio" variant="outline" data-track="cta_projects" data-location="hero">
            {dict.cta.projects}
          </Cta>
        </div>
        <p className="mt-4 text-sm">
          {dict.cta.orCall}{" "}
          <a
            href={`tel:${business.phoneE164}`}
            data-track="click_call"
            data-location="hero"
            className="inline-block py-2 font-semibold whitespace-nowrap underline underline-offset-4"
          >
            {business.phoneDisplay}
          </a>
        </p>
      </div>
      <div className="flex flex-col bg-sand">
        <BeforeAfter
          slug={heroWork.slug}
          alt={heroWork.alt[locale]}
          labels={dict.labels}
          sizes="(min-width: 1024px) 58vw, 100vw"
          preload
        />
        <div className="flex grow flex-col justify-center gap-4 px-4 py-6 lg:px-8">
          <dl className="grid grid-cols-3 gap-x-4">
            {t.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-sm text-umber">{stat.label}</dt>
                <dd className="font-display text-4xl leading-none font-medium sm:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 border-t border-ink/25 pt-3 text-sm font-semibold">
            {t.trust.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Clients({ dict }: SectionProps) {
  const t = dict.clients;
  return (
    <section aria-labelledby="clients-title" className="bg-night py-16 text-ivory lg:py-24">
      <div className="page-x">
        <h2 id="clients-title" className={heading}>
          {t.title}
        </h2>
        <p className="mt-4 max-w-2xl text-sand">{t.text}</p>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {clientGroups.map((group) => (
            <div key={group.key} className="border-t border-ivory/30 pt-4">
              <h3 className="text-sm font-semibold text-gold">{t.groups[group.key]}</h3>
              <ul className="mt-3 space-y-1 font-display text-2xl leading-snug">
                {group.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <WhatsappCta message={t.message} location="clients" variant="light" className="mt-10">
          {t.cta}
        </WhatsappCta>
      </div>
    </section>
  );
}

export function Services({ dict }: SectionProps) {
  const t = dict.services;
  return (
    <section id="services" aria-labelledby="services-title" className="py-16 lg:py-24">
      <div className="page-x">
        <h2 id="services-title" className={heading}>
          {t.title}
        </h2>
        <p className="mt-4 max-w-2xl text-umber">{t.text}</p>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item) => (
            <article key={item.title} className="flex flex-col">
              {item.image ? (
                <div className="relative aspect-[3/2] overflow-hidden bg-sand">
                  <Image
                    src={`/works/${item.image}-after.webp`}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex aspect-[3/2] items-end bg-forest p-5 font-display text-4xl text-ivory">{item.title}</div>
              )}
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 grow text-umber">{item.text}</p>
              <WhatsappCta
                message={`${dict.whatsappMessage} ${item.title}.`}
                location="services"
                variant="outline"
                className="mt-4 self-start"
              >
                {dict.cta.consult}
              </WhatsappCta>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Prices({ locale, dict }: SectionProps) {
  const t = dict.prices;
  return (
    <section id="prices" aria-labelledby="prices-title" className="bg-sand py-16 lg:py-24">
      <div className="page-x">
        <h2 id="prices-title" className={heading}>
          {t.title}
        </h2>
        <p className="mt-4 max-w-2xl text-umber">{t.text}</p>
        <div className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {priceGroups.map((group) => (
            <div key={group.title.ru}>
              <h3 className="border-b-2 border-ink pb-2 font-display text-2xl font-medium">{group.title[locale]}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name.ru} className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-2.5">
                    <span>{item.name[locale]}</span>
                    <span className="font-semibold whitespace-nowrap">
                      {t.from.replace("{price}", `${item.from.toLocaleString("ru-RU")} ₸`)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm text-umber">{t.note}</p>
        <WhatsappCta message={dict.whatsappMessage} location="prices" className="mt-6">
          {t.cta}
        </WhatsappCta>
      </div>
    </section>
  );
}

export function WhyUs({ dict }: SectionProps) {
  const t = dict.why;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-sand py-16 lg:py-24">
      <div className="page-x grid gap-10 lg:grid-cols-[4fr_8fr]">
        <div>
          <h2 id="about-title" className={heading}>
            {t.title}
          </h2>
          <p className="mt-4 text-umber">{t.text}</p>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {t.items.map((item) => (
            <li key={item.title} className="border-t border-ink/25 py-5">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-umber">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process({ dict }: SectionProps) {
  const t = dict.process;
  return (
    <section aria-labelledby="process-title" className="py-16 lg:py-24">
      <div className="page-x">
        <h2 id="process-title" className={heading}>
          {t.title}
        </h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, index) => (
            <li key={step.title} className="border-t-2 border-ink pt-4">
              <span aria-hidden="true" className="font-display text-5xl text-forest">
                {index + 1}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-umber">{step.text}</p>
            </li>
          ))}
        </ol>
        <WhatsappCta message={dict.whatsappMessage} location="process" className="mt-10">
          {dict.cta.estimate}
        </WhatsappCta>
      </div>
    </section>
  );
}

export function Fabrics({ dict }: SectionProps) {
  const t = dict.fabrics;
  return (
    <section aria-labelledby="fabrics-title" className="bg-forest py-16 text-ivory lg:py-24">
      <div className="page-x grid gap-10 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2 id="fabrics-title" className={heading}>
            {t.title}
          </h2>
          <p className="mt-4 text-sand">{t.text}</p>
          <p className="mt-4 text-sm text-sand">{t.more}</p>
        </div>
        <ul>
          {t.items.map((item) => (
            <li key={item.name} className="grid gap-1 border-t border-ivory/30 py-4 sm:grid-cols-[1fr_2fr] sm:items-baseline">
              <h3 className="font-display text-3xl">{item.name}</h3>
              <p className="text-sm text-sand">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Reviews({ dict }: SectionProps) {
  const t = dict.reviews;
  if (reviews.length === 0) {
    if (process.env.NODE_ENV === "production") return null;
    return (
      <section className="page-x py-16">
        <h2 className={heading}>{t.title}</h2>
        <p className="mt-4 border-2 border-dashed border-umber p-6 text-umber">{t.placeholder}</p>
      </section>
    );
  }
  return (
    <section aria-labelledby="reviews-title" className="py-16 lg:py-24">
      <div className="page-x">
        <h2 id="reviews-title" className={heading}>
          {t.title}
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.author + review.text} className="border-t-2 border-ink pt-4">
              <blockquote>{review.text}</blockquote>
              <p className="mt-3 text-sm font-semibold">
                {review.author}, {review.sourceUrl ? <a href={review.sourceUrl} className="underline">{review.source}</a> : review.source}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq({ dict }: SectionProps) {
  const t = dict.faq;
  return (
    <section aria-labelledby="faq-title" className="py-16 lg:py-24">
      <div className="page-x grid gap-8 lg:grid-cols-[4fr_8fr]">
        <h2 id="faq-title" className={heading}>
          {t.title}
        </h2>
        <div>
          {t.items.map((item) => (
            <details key={item.q} className="group border-t border-ink/25 last:border-b">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                <h3>{item.q}</h3>
                <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-5 text-umber">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ dict }: SectionProps) {
  const t = dict.final;
  return (
    <section aria-labelledby="final-title" className="bg-night py-16 text-ivory lg:py-28">
      <div className="page-x">
        <h2 id="final-title" className="max-w-4xl font-display text-5xl leading-none font-medium lg:text-8xl">
          {t.title}
        </h2>
        <p className="mt-5 max-w-xl text-sand">{t.text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsappCta message={dict.whatsappMessage} location="final" variant="light">
            {dict.cta.estimate}
          </WhatsappCta>
          <Cta
            href={`tel:${business.phoneE164}`}
            variant="outlineLight"
            data-track="click_call"
            data-location="final"
          >
            <Phone className="size-4" aria-hidden="true" />
            {dict.cta.call}
          </Cta>
        </div>
      </div>
    </section>
  );
}

export function Footer({ locale, dict }: SectionProps) {
  const t = dict.footer;
  const { address, hours } = business;
  const fullAddress = `${address.city[locale]}, ${address.street[locale]}, ${address.district[locale]}`;
  const linkClass = "inline-flex min-h-11 items-center hover:text-gold";
  return (
    <footer id="contacts" className="border-t border-ivory/15 bg-night pt-12 pb-24 text-sm text-ivory lg:pb-12">
      <div className="page-x grid gap-10 md:grid-cols-3">
        <div>
          <Image src={logo} alt={business.name} sizes="176px" className="w-44 mix-blend-screen" />
          <p className="mt-4 max-w-xs text-sand">{t.tagline}</p>
        </div>
        <address className="not-italic">
          <h2 className="mb-2 font-semibold">{t.contacts}</h2>
          <ul>
            <li>
              <a href={`tel:${business.phoneE164}`} data-track="click_call" data-location="footer" className={`${linkClass} gap-2`}>
                <Phone className="size-4" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={business.mapUrl} target="_blank" rel="noopener noreferrer" data-track="click_map" data-location="footer" className={`${linkClass} gap-2 underline-offset-4 hover:underline`}>
                <MapPin className="size-4 shrink-0" aria-hidden="true" />
                {fullAddress}
              </a>
            </li>
            {hours && <li className="py-2">{hours[locale]}</li>}
            <li className="flex gap-5">
              <a href={business.instagram} target="_blank" rel="noopener noreferrer" data-track="click_instagram" data-location="footer" className={linkClass}>
                Instagram
              </a>
              <a href={business.tiktok} target="_blank" rel="noopener noreferrer" data-track="click_tiktok" data-location="footer" className={linkClass}>
                TikTok
              </a>
            </li>
          </ul>
        </address>
        <nav aria-label={t.navigation}>
          <h2 className="mb-2 font-semibold">{t.navigation}</h2>
          <ul>
            <li><a href={`/${locale}#services`} className={linkClass}>{dict.nav.services}</a></li>
            <li><a href={`/${locale}#prices`} className={linkClass}>{dict.nav.prices}</a></li>
            <li><a href={`/${locale}#portfolio`} className={linkClass}>{dict.nav.portfolio}</a></li>
            <li><a href={`/${locale}#about`} className={linkClass}>{dict.nav.about}</a></li>
            <li><a href={`/${locale}/privacy`} className={linkClass}>{t.privacy}</a></li>
          </ul>
        </nav>
      </div>
      <p className="page-x mt-8 text-sand">
        © {new Date().getFullYear()} {business.name}. {t.rights}
      </p>
    </footer>
  );
}
