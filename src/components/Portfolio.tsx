"use client";

import { works, type WorkCategory } from "@/content/works";
import type { Locale } from "@/i18n";
import type { Dict } from "@/i18n/ru";
import { track } from "@/lib/analytics";
import Image from "next/image";
import { useState } from "react";
import { BeforeAfter } from "./BeforeAfter";

const PAGE_SIZE = 8;
const categories = Object.keys({
  sofas: 1,
  corner: 1,
  sets: 1,
  chairs: 1,
  beds: 1,
  commercial: 1,
  custom: 1,
} satisfies Record<WorkCategory, number>) as WorkCategory[];

export function Portfolio({ locale, dict }: { locale: Locale; dict: Dict }) {
  const t = dict.portfolio;
  const [category, setCategory] = useState<WorkCategory | "all">("all");
  const [selected, setSelected] = useState(works[1].slug);
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = category === "all" ? works : works.filter((work) => work.category === category);
  const current = works.find((work) => work.slug === selected) ?? works[0];

  function chooseCategory(next: WorkCategory | "all") {
    setCategory(next);
    setVisible(PAGE_SIZE);
    setSelected((next === "all" ? works[1] : works.find((work) => work.category === next)!).slug);
    track("portfolio_filter", { category: next });
  }

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-night py-16 text-ivory lg:py-24">
      <div className="page-x">
        <div className="max-w-2xl">
          <h2 id="portfolio-title" className="font-display text-5xl leading-none font-medium lg:text-7xl">
            {t.title}
          </h2>
          <p className="mt-4 text-sand">{t.text}</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {(["all", ...categories] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => chooseCategory(item)}
              className="min-h-11 border border-ivory/30 px-4 text-sm transition-colors hover:border-ivory aria-pressed:border-ivory aria-pressed:bg-ivory aria-pressed:text-ink"
            >
              {item === "all" ? t.all : t.categories[item]}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[7fr_5fr]">
          <figure>
            {current.photoOnly ? (
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-sand">
                <Image
                  src={`/works/${current.slug}.webp`}
                  alt={current.alt[locale]}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <BeforeAfter
                key={current.slug}
                slug={current.slug}
                alt={current.alt[locale]}
                labels={dict.labels}
                sizes="(min-width: 1024px) 58vw, 100vw"
              />
            )}
            <figcaption className="mt-3 text-sm text-sand">{current.alt[locale]}</figcaption>
          </figure>

          <div>
            <ul aria-label={t.choose} className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3">
              {filtered.slice(0, visible).map((work) => (
                <li key={work.slug}>
                  <button
                    type="button"
                    aria-pressed={work.slug === current.slug}
                    aria-label={work.alt[locale]}
                    onClick={() => {
                      setSelected(work.slug);
                      track("portfolio_select", { work: work.slug });
                    }}
                    className="relative block aspect-[3/2] w-full overflow-hidden opacity-70 transition-opacity hover:opacity-100 aria-pressed:opacity-100 aria-pressed:outline-2 aria-pressed:outline-gold"
                  >
                    <Image src={`/works/${work.slug}${work.photoOnly ? "" : "-after"}.webp`} alt="" fill sizes="(min-width: 1024px) 13vw, 30vw" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
            {visible < filtered.length && (
              <button
                type="button"
                onClick={() => setVisible((count) => count + PAGE_SIZE)}
                className="mt-4 min-h-11 w-full border border-ivory/30 text-sm transition-colors hover:border-ivory"
              >
                {t.more}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
