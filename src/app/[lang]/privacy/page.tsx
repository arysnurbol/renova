import { Header } from "@/components/Header";
import { Footer } from "@/components/Sections";
import { getDict, hasLocale } from "@/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { privacy } = getDict(lang);
  return {
    title: `${privacy.title} — RENOVA`,
    description: privacy.metaDescription,
    alternates: {
      canonical: `/${lang}/privacy`,
      languages: { ru: "/ru/privacy", kk: "/kk/privacy", "x-default": "/ru/privacy" },
    },
  };
}

export default async function PrivacyPage({ params }: PageProps) {
  const { lang: locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDict(locale);
  const t = dict.privacy;

  return (
    <>
      <Header locale={locale} dict={dict} />
      <main id="main" className="page-x py-12 lg:py-20">
        <h1 className="max-w-3xl font-display text-5xl leading-none font-medium">{t.title}</h1>
        <div className="mt-8 max-w-2xl">
          {t.sections.map((section) => (
            <section key={section.title} className="mt-6">
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-1 text-umber">{section.text}</p>
            </section>
          ))}
        </div>
        <a href={`/${locale}`} className="mt-8 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
          {t.back}
        </a>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
