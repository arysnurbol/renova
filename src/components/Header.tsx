import { business } from "@/config/business";
import { locales, type Locale } from "@/i18n";
import type { Dict } from "@/i18n/ru";
import { Phone } from "lucide-react";
import Image from "next/image";
import { WhatsappCta } from "./Cta";
import { MobileMenu } from "./MobileMenu";
import wordmark from "../../public/brand/wordmark.png";

export function Header({ locale, dict }: { locale: Locale; dict: Dict }) {
  const links = [
    { href: `/${locale}#services`, label: dict.nav.services },
    { href: `/${locale}#prices`, label: dict.nav.prices },
    { href: `/${locale}#portfolio`, label: dict.nav.portfolio },
    { href: `/${locale}#about`, label: dict.nav.about },
    { href: `/${locale}#contacts`, label: dict.nav.contacts },
  ];
  const otherLocale = locales.find((item) => item !== locale)!;
  const languageLink = (
    <a
      href={`/${otherLocale}`}
      lang={otherLocale}
      aria-label={dict.nav.switchLanguageLabel}
      data-track="language_switch"
      data-location="header"
      className="inline-flex min-h-11 items-center hover:text-gold"
    >
      {dict.nav.switchLanguage}
    </a>
  );

  return (
    <header className="sticky top-0 z-30 bg-night text-ivory">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ivory focus:p-3 focus:text-ink">
        {dict.nav.skip}
      </a>
      <div className="page-x flex h-16 items-center justify-between gap-6">
        <a href={`/${locale}`} aria-label={business.name} className="shrink-0">
          <Image src={wordmark} alt={business.name} preload sizes="170px" className="h-9 w-auto mix-blend-screen" />
        </a>

        <nav aria-label={dict.nav.label} className="hidden items-center gap-7 text-sm lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center hover:text-gold">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 text-sm lg:flex">
          {languageLink}
          <a
            href={`tel:${business.phoneE164}`}
            data-track="click_call"
            data-location="header"
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:text-gold"
          >
            <Phone className="size-4" aria-hidden="true" />
            {business.phoneDisplay}
          </a>
          <WhatsappCta message={dict.whatsappMessage} location="header" variant="light" className="whitespace-nowrap">
            WhatsApp
          </WhatsappCta>
        </div>

        <MobileMenu dict={dict} links={links} languageLink={languageLink} />
      </div>
    </header>
  );
}
