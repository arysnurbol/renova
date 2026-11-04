// Единая точка отправки событий. До согласия счётчики не загружены, и вызовы ничего не делают.
type Params = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (...args: unknown[]) => void;
  }
}

export const analyticsIds = {
  gtm: process.env.NEXT_PUBLIC_GTM_ID,
  ga: process.env.NEXT_PUBLIC_GA_ID,
  ym: process.env.NEXT_PUBLIC_YM_ID,
};

export function track(event: string, params: Params = {}) {
  window.dataLayer?.push({ event, ...params });
  window.gtag?.("event", event, params);
  if (analyticsIds.ym) window.ym?.(Number(analyticsIds.ym), "reachGoal", event, params);
}
