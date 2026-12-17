"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import type { NavItem, NavMenu } from "@/lib/navigation";
import { switchLocalePath, locales, localeLabels, lp, type Locale } from "@/i18n/config";

export type HeaderLabels = {
  primary: string;
  mobile: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  homeLabel: string;
  requestCollection: string;
  certifiedLine: string;
  phoneDisplay: string;
  phoneTel: string;
  email: string;
};

const CLOSE_DELAY = 140;

export function Header({ locale, nav, labels }: { locale: Locale; nav: NavItem[]; labels: HeaderLabels }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement | null>());
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const hoverOpenedAt = useRef(0);

  const clearTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);
  const scheduleClose = useCallback(() => {
    clearTimer();
    closeTimer.current = setTimeout(() => setOpenMenu(null), CLOSE_DELAY);
  }, [clearTimer]);
  const closeAll = useCallback(() => {
    clearTimer();
    setOpenMenu(null);
    setMobileOpen(false);
  }, [clearTimer]);

  // Close menus when the route changes (state adjusted during render, as React recommends).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenMenu(null);
    setMobileOpen(false);
    setOpenSection(null);
  }
  useEffect(() => clearTimer, [pathname, clearTimer]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (mobileOpen) {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
      } else if (openMenu) {
        const trigger = triggers.current.get(openMenu);
        setOpenMenu(null);
        trigger?.focus();
      }
    }
    function onPointer(e: MouseEvent) {
      if (openMenu && headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [openMenu, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerCloseRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const active = nav.find((i): i is NavMenu => i.kind === "menu" && i.id === openMenu) ?? null;

  const langSwitch = (compact: boolean) => (
    <div role="group" aria-label={labels.language} className="flex items-center gap-1">
      {locales.map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, l)}
          hrefLang={l === "fr" ? "fr-CA" : "en-CA"}
          lang={l === "fr" ? "fr-CA" : "en-CA"}
          prefetch={false}
          aria-current={l === locale ? "true" : undefined}
          onClick={closeAll}
          className={`rounded-sm px-2 py-1 text-[13px] font-semibold ${
            l === locale ? "bg-ink text-white" : "text-ink-2 hover:text-green"
          } ${compact ? "" : "border border-line px-3 py-1.5"}`}
        >
          {compact ? localeLabels[l].short : localeLabels[l].long}
        </Link>
      ))}
    </div>
  );

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-paper" onMouseLeave={scheduleClose}>
      {/* Utility bar (desktop) */}
      <div className="hidden border-b border-line bg-surface lg:block">
        <div className="mx-auto flex h-9 w-full max-w-[1200px] items-center justify-between px-10 text-[13px] text-ink-2">
          <p>{labels.certifiedLine}</p>
          <div className="flex items-center gap-5">
            <a href={`tel:${labels.phoneTel}`} className="inline-flex items-center gap-1.5 hover:text-green">
              <Icon name="phone" size={15} />
              {labels.phoneDisplay}
            </a>
            <a href={`mailto:${labels.email}`} className="inline-flex items-center gap-1.5 hover:text-green">
              <Icon name="mail" size={15} />
              {labels.email}
            </a>
            {langSwitch(true)}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[84px] lg:px-10">
        <Logo href={lp(locale, "/")} label={labels.homeLabel} height={50} priority onClick={closeAll} className="inline-flex lg:hidden" />
        <Logo href={lp(locale, "/")} label={labels.homeLabel} height={60} priority onClick={closeAll} className="hidden lg:inline-flex" />

        <nav aria-label={labels.primary} className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) =>
              item.kind === "menu" ? (
                <li
                  key={item.id}
                  onMouseEnter={() => {
                    clearTimer();
                    if (openMenu !== item.id) hoverOpenedAt.current = Date.now();
                    setOpenMenu(item.id);
                  }}
                >
                  <button
                    type="button"
                    ref={(el) => {
                      triggers.current.set(item.id, el);
                    }}
                    aria-expanded={openMenu === item.id}
                    aria-controls={`menu-${item.id}`}
                    onClick={(e) => {
                      // A mouse click right after hover-open keeps the panel open
                      // instead of toggling it shut; keyboard activation toggles.
                      if (e.detail > 0 && openMenu === item.id && Date.now() - hoverOpenedAt.current < 700) return;
                      setOpenMenu((cur) => (cur === item.id ? null : item.id));
                    }}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-[15px] font-medium ${
                      openMenu === item.id ? "text-green" : "text-ink hover:text-green"
                    }`}
                  >
                    {item.label}
                    <Icon name="chevron-down" size={15} className={openMenu === item.id ? "rotate-180" : ""} />
                  </button>
                </li>
              ) : (
                <li key={item.id} onMouseEnter={scheduleClose}>
                  <Link href={item.href} className="inline-block px-3 py-2 text-[15px] font-medium text-ink hover:text-green">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href={lp(locale, "/collection")} track="header_request_collection" onClick={closeAll}>
            {labels.requestCollection}
          </Button>
        </div>

        <button
          ref={hamburgerRef}
          type="button"
          className="inline-flex items-center justify-center rounded-sm border border-line p-2.5 text-ink lg:hidden"
          aria-label={labels.openMenu}
          aria-expanded={mobileOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMobileOpen(true)}
        >
          <Icon name="menu" size={22} />
        </button>
      </div>

      {/* Desktop menu panel */}
      {active && (
        <div
          id={`menu-${active.id}`}
          className="absolute inset-x-0 top-full hidden border-b border-line bg-paper shadow-[0_18px_30px_-24px_rgba(31,35,40,0.35)] lg:block"
          onMouseEnter={clearTimer}
          onMouseLeave={scheduleClose}
        >
          <div className="mx-auto w-full max-w-[1200px] px-10 py-8">
            {active.intro && <p className="mb-6 max-w-[70ch] text-[15px] text-ink-2">{active.intro}</p>}
            <div className="grid grid-cols-3 gap-x-10 gap-y-6">
              {active.columns.map((col, i) => (
                <div key={col.title ?? i}>
                  {col.title && (
                    <p className="mb-3 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-muted">{col.title}</p>
                  )}
                  <ul className="grid gap-1">
                    {col.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          onClick={closeAll}
                          className="block py-1.5 text-[15px] text-ink hover:text-green hover:underline hover:underline-offset-4"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-line pt-4">
              <Link href={active.footer.href} onClick={closeAll} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-green hover:underline">
                {active.footer.label}
                <Icon name="arrow-right" size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile drawer */}
      <div className={`lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <div
          className={`fixed inset-0 z-40 bg-ink/50 transition-opacity duration-200 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={labels.mobile}
          className={`fixed right-0 top-0 z-50 flex h-full w-[min(90vw,380px)] flex-col bg-paper transition-transform duration-200 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5">
            <Logo href={lp(locale, "/")} label={labels.homeLabel} height={44} onClick={closeAll} />
            <button
              ref={drawerCloseRef}
              type="button"
              className="inline-flex items-center justify-center rounded-sm border border-line p-2 text-ink"
              aria-label={labels.closeMenu}
              onClick={() => setMobileOpen(false)}
            >
              <Icon name="close" size={20} />
            </button>
          </div>
          <nav aria-label={labels.mobile} className="flex-1 overflow-y-auto overscroll-contain px-5 py-3">
            <ul>
              {nav.map((item) =>
                item.kind === "menu" ? (
                  <li key={item.id} className="border-b border-line">
                    <button
                      type="button"
                      aria-expanded={openSection === item.id}
                      aria-controls={`acc-${item.id}`}
                      onClick={() => setOpenSection((cur) => (cur === item.id ? null : item.id))}
                      className="flex w-full items-center justify-between py-3.5 text-left text-[17px] font-semibold text-ink"
                    >
                      {item.label}
                      <Icon name="chevron-down" size={18} className={openSection === item.id ? "rotate-180" : ""} />
                    </button>
                    <div id={`acc-${item.id}`} hidden={openSection !== item.id} className="pb-3">
                      {item.columns.map((col, i) => (
                        <div key={col.title ?? i} className="mb-2">
                          {col.title && <p className="pt-2 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-muted">{col.title}</p>}
                          <ul>
                            {col.links.map((l) => (
                              <li key={l.href}>
                                <Link href={l.href} onClick={closeAll} className="block py-2 text-[15.5px] text-ink-2 hover:text-green">
                                  {l.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link href={item.footer.href} onClick={closeAll} className="mt-1 inline-flex items-center gap-1.5 py-2 text-[15px] font-semibold text-green">
                        {item.footer.label}
                        <Icon name="arrow-right" size={16} />
                      </Link>
                    </div>
                  </li>
                ) : (
                  <li key={item.id} className="border-b border-line">
                    <Link href={item.href} onClick={closeAll} className="block py-3.5 text-[17px] font-semibold text-ink hover:text-green">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="shrink-0 space-y-4 border-t border-line px-5 py-5">
            {langSwitch(false)}
            <div className="grid gap-2 text-[15px]">
              <a href={`tel:${labels.phoneTel}`} className="inline-flex items-center gap-2 font-semibold text-ink">
                <Icon name="phone" size={17} className="text-green" />
                {labels.phoneDisplay}
              </a>
              <a href={`mailto:${labels.email}`} className="inline-flex items-center gap-2 text-ink-2">
                <Icon name="mail" size={17} className="text-green" />
                {labels.email}
              </a>
            </div>
            <Button href={lp(locale, "/collection")} track="mobile_request_collection" className="w-full" onClick={closeAll}>
              {labels.requestCollection}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
