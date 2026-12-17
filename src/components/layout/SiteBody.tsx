import { organizationSchema, localBusinessSchema, webSiteSchema } from "@/lib/seo";
import { gtmNoscriptSrc } from "@/lib/gtm";
import { JsonLd } from "@/components/JsonLd";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnalyticsListener } from "@/components/analytics/AnalyticsListener";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { getMainNav } from "@/lib/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";
import { type Locale } from "@/i18n/config";

/**
 * Everything inside <body>, shared by both locale root layouts so the chrome
 * and site-wide JSON-LD stay defined in exactly one place. Server component:
 * navigation is built here and passed to the client header as plain data.
 */
export function SiteBody({ locale, children }: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  const t = getDictionary(locale);
  return (
    <>
      <noscript>
        <iframe
          src={gtmNoscriptSrc}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      <JsonLd data={[organizationSchema(locale), localBusinessSchema(locale), webSiteSchema(locale)]} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <Header
        locale={locale}
        nav={getMainNav(locale)}
        labels={{
          primary: t.nav.primary,
          mobile: t.nav.mobile,
          openMenu: t.nav.openMenu,
          closeMenu: t.nav.closeMenu,
          language: t.nav.language,
          homeLabel: t.common.homeLabel,
          requestCollection: t.common.requestCollection,
          certifiedLine: t.common.certifiedLine,
          phoneDisplay: locale === "fr" ? site.phone.displayFr : site.phone.display,
          phoneTel: site.phone.tel,
          email: site.email,
        }}
      />
      <main id="main">{children}</main>
      <Footer locale={locale} />
      <AnalyticsListener locale={locale} />
      <ChatWidget locale={locale} labels={t.chat} />
    </>
  );
}
