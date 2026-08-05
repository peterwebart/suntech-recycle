import { organizationSchema, localBusinessSchema, webSiteSchema } from "@/lib/seo";
import { gtmNoscriptSrc } from "@/lib/gtm";
import { JsonLd } from "@/components/JsonLd";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealObserver } from "@/components/RevealObserver";
import { getDictionary } from "@/i18n/dictionaries";
import { type Locale } from "@/i18n/config";

/**
 * Everything inside <body>, shared by both locale root layouts so the chrome
 * and site-wide JSON-LD stay defined in exactly one place.
 */
export function SiteBody({
  locale,
  children,
}: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  const t = getDictionary(locale);
  return (
    <>
      {/* Google Tag Manager (noscript) */}
      <noscript>
        <iframe
          src={gtmNoscriptSrc}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      {/* End Google Tag Manager (noscript) */}
      <JsonLd
        data={[organizationSchema(locale), localBusinessSchema(locale), webSiteSchema(locale)]}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <RevealObserver />
    </>
  );
}
