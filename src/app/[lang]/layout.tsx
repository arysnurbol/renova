import { Analytics } from "@/components/Analytics";
import { indexable, siteUrl } from "@/config/business";
import { getDict, hasLocale, locales } from "@/i18n";
import type { Metadata } from "next";
import { Cormorant, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";

const cormorant = Cormorant({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-manrope",
});

type LayoutProps = { children: ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta, ogLocale } = getDict(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { ru: "/ru", kk: "/kk", "x-default": "/ru" },
    },
    openGraph: {
      type: "website",
      siteName: "RENOVA",
      title: meta.title,
      description: meta.description,
      url: `/${lang}`,
      locale: ogLocale,
      images: [{ url: "/brand/og.jpg", width: 1200, height: 630, alt: "RENOVA" }],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: ["/brand/og.jpg"] },
    robots: indexable ? undefined : { index: false, follow: false },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
      yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <html lang={dict.htmlLang} className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics locale={lang} t={dict.consent} />
      </body>
    </html>
  );
}
