"use client";

import { useEffect } from "react";
import { pushEvent } from "@/lib/analytics";
import type { Locale } from "@/i18n/config";

/**
 * One delegated click listener that sends conversion events to the GTM
 * dataLayer (GTM-5LQFSBGC is configured in lib/gtm.ts):
 *   phone_click  – any tel: link
 *   email_click  – any mailto: link
 *   cta_click    – any element with data-track="<label>" (collection CTAs etc.)
 * Form submissions push generate_lead from the forms themselves, and chat
 * events are pushed by the chat widget. Nothing is sent if GTM is blocked.
 */
export function AnalyticsListener({ locale }: { locale: Locale }) {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("a, button");
      if (!el) return;
      const page = window.location.pathname;
      const href = el instanceof HTMLAnchorElement ? el.getAttribute("href") ?? "" : "";
      if (href.startsWith("tel:")) {
        pushEvent("phone_click", { page, locale, link_text: el.textContent?.trim() ?? "" });
      } else if (href.startsWith("mailto:")) {
        pushEvent("email_click", { page, locale });
      }
      const label = el.dataset.track;
      if (label) pushEvent("cta_click", { cta: label, page, locale, destination: href });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [locale]);
  return null;
}
