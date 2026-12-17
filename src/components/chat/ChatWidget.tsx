"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { pushEvent } from "@/lib/analytics";
import type { Locale } from "@/i18n/config";

/**
 * tawk.to live chat.
 *
 * Configuration (environment variables, set in Coolify; never hard-code IDs):
 *   NEXT_PUBLIC_TAWK_PROPERTY_ID   – Administration › Overview › Property ID
 *   NEXT_PUBLIC_TAWK_WIDGET_ID_EN  – widget configured in English
 *   NEXT_PUBLIC_TAWK_WIDGET_ID_FR  – widget configured in French
 *   NEXT_PUBLIC_TAWK_WIDGET_ID     – optional single widget for both languages
 *   NEXT_PUBLIC_TAWK_LOAD          – "click" (default) or "idle"
 *
 * "click": no third-party script, request or cookie until the visitor opens
 * the chat (privacy-conscious, zero impact on page speed). "idle": the widget
 * loads after the first interaction once the browser is idle, which enables
 * proactive triggers. Business hours, offline messages and the pre-chat
 * (lead capture) form are configured in the tawk.to dashboard.
 * Without a property ID the component renders nothing.
 */

type TawkApi = {
  onLoad?: () => void;
  onChatStarted?: () => void;
  onOfflineSubmit?: (data: unknown) => void;
  onPrechatSubmit?: (data: unknown) => void;
  onChatMaximized?: () => void;
  maximize?: () => void;
  showWidget?: () => void;
};
declare global {
  interface Window {
    Tawk_API?: TawkApi;
    Tawk_LoadStart?: Date;
  }
}

const PROPERTY = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || "";
const WIDGET_EN = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID_EN || process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "";
const WIDGET_FR = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID_FR || process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "";
const MODE = process.env.NEXT_PUBLIC_TAWK_LOAD === "idle" ? "idle" : "click";
const ID_RE = /^[A-Za-z0-9]+$/;

export function ChatWidget({
  locale,
  labels,
}: {
  locale: Locale;
  labels: { open: string; loading: string; unavailable: string };
}) {
  const widget = locale === "fr" ? WIDGET_FR : WIDGET_EN;
  const enabled = ID_RE.test(PROPERTY) && ID_RE.test(widget);
  const [state, setState] = useState<"idle" | "loading" | "loaded" | "error">("idle");
  const openOnLoad = useRef(false);

  const load = useCallback(
    (maximize: boolean) => {
      if (!enabled || document.getElementById("tawk-script")) return;
      openOnLoad.current = maximize;
      setState("loading");
      const api: TawkApi = (window.Tawk_API = window.Tawk_API || {});
      window.Tawk_LoadStart = new Date();
      api.onLoad = () => {
        setState("loaded");
        if (openOnLoad.current) api.maximize?.();
      };
      api.onChatStarted = () => pushEvent("chat_started", { locale, page: window.location.pathname });
      api.onOfflineSubmit = () => pushEvent("chat_offline_message", { locale, page: window.location.pathname });
      api.onPrechatSubmit = () => pushEvent("chat_prechat_submit", { locale, page: window.location.pathname });
      const s = document.createElement("script");
      s.id = "tawk-script";
      s.async = true;
      s.src = `https://embed.tawk.to/${PROPERTY}/${widget}`;
      s.charset = "UTF-8";
      s.setAttribute("crossorigin", "*");
      s.onerror = () => setState("error");
      document.body.appendChild(s);
    },
    [enabled, widget, locale],
  );

  useEffect(() => {
    if (!enabled || MODE !== "idle") return;
    const start = () => {
      const run = () => load(false);
      if ("requestIdleCallback" in window) {
        (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(run);
      } else {
        setTimeout(run, 1500);
      }
      events.forEach((ev) => window.removeEventListener(ev, start));
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    events.forEach((ev) => window.addEventListener(ev, start, { once: true, passive: true }));
    return () => events.forEach((ev) => window.removeEventListener(ev, start));
  }, [enabled, load]);

  if (!enabled || MODE === "idle" || state === "loaded") return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {state === "error" ? (
        <p role="status" className="max-w-[260px] rounded-md border border-line bg-paper p-3 text-[14px] text-ink-2 shadow-lg">
          {labels.unavailable}
        </p>
      ) : (
        <button
          type="button"
          onClick={() => {
            pushEvent("chat_open", { locale, page: window.location.pathname });
            load(true);
          }}
          disabled={state === "loading"}
          className="inline-flex items-center gap-2 rounded-sm border border-green bg-green px-4 py-3 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(31,35,40,0.6)] hover:bg-green-dark disabled:opacity-80"
        >
          <Icon name="chat" size={19} />
          {state === "loading" ? labels.loading : labels.open}
        </button>
      )}
    </div>
  );
}
