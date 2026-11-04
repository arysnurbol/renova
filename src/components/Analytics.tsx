"use client";

import type { Dict } from "@/i18n/ru";
import { analyticsIds, track } from "@/lib/analytics";
import Script from "next/script";
import { useEffect, useState } from "react";

const CONSENT_KEY = "renova-analytics-consent";
const hasCounters = Object.values(analyticsIds).some(Boolean);

function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function Analytics({ locale, t }: { locale: string; t: Dict["consent"] }) {
  const [consent, setConsent] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    setConsent(readConsent());

    function onClick(event: MouseEvent) {
      const element = (event.target as Element).closest<HTMLElement>("[data-track]");
      if (element) track(element.dataset.track!, { location: element.dataset.location ?? "", locale });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [locale]);

  function decide(value: "granted" | "denied") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {}
    setConsent(value);
  }

  if (!hasCounters) return null;

  if (consent === null) {
    return (
      <div role="region" aria-label="Cookies" className="fixed inset-x-4 bottom-20 z-40 max-w-md bg-night p-4 text-sm text-ivory shadow-lg sm:bottom-4">
        <p>{t.text}</p>
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={() => decide("granted")} className="min-h-11 bg-ivory px-4 font-semibold text-ink">
            {t.accept}
          </button>
          <button type="button" onClick={() => decide("denied")} className="min-h-11 border border-ivory/40 px-4">
            {t.decline}
          </button>
        </div>
      </div>
    );
  }

  if (consent !== "granted") return null;

  return (
    <>
      {analyticsIds.gtm && (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${analyticsIds.gtm}';document.head.appendChild(s);`}
        </Script>
      )}
      {analyticsIds.ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsIds.ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${analyticsIds.ga}');`}
          </Script>
        </>
      )}
      {analyticsIds.ym && (
        <Script id="ym" strategy="afterInteractive">
          {`window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};window.ym.l=Date.now();var y=document.createElement('script');y.async=true;y.src='https://mc.yandex.ru/metrika/tag.js';document.head.appendChild(y);ym(${Number(analyticsIds.ym)},'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true});`}
        </Script>
      )}
    </>
  );
}
