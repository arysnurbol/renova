import { business, siteUrl } from "@/config/business";
import type { Locale } from "@/i18n";
import type { Dict } from "@/i18n/ru";

export function JsonLd({ locale, dict }: { locale: Locale; dict: Dict }) {
  const { address, hours } = business;
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: business.name,
    description: dict.meta.description,
    url: `${siteUrl}/${locale}`,
    telephone: business.phoneE164,
    logo: `${siteUrl}/brand/logo.png`,
    image: `${siteUrl}/works/tufted-sofa-armchair-green-after.webp`,
    sameAs: [business.instagram, business.tiktok],
    hasMap: business.mapUrl,
    inLanguage: locale,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street[locale]}, ${address.district[locale]}`,
      addressLocality: address.city[locale],
      addressCountry: "KZ",
    },
    areaServed: { "@type": "City", name: address.city[locale] },
    ...(hours && { openingHours: hours.schema }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.services.title,
      itemListElement: dict.services.items.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item.title, description: item.text },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
