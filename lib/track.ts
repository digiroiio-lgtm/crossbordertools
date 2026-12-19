/**
 * Pushes a custom event to the Google tag's dataLayer (GTM forwards it to GA4).
 * No personal data and no free text: only ids, positions and the locale.
 * Consent Mode decides what Google may store.
 */
export function trackEvent(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer = w.dataLayer || []).push({ event, ...params });
}
