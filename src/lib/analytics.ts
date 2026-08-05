type DataLayerRecord = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerRecord[];
  }
}

/**
 * Push an event into the GTM dataLayer. Safe to call anywhere — no-ops during
 * SSR and when GTM hasn't loaded (the array is created if missing, and GTM
 * replays it on load).
 */
export function pushEvent(event: string, params: DataLayerRecord = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
