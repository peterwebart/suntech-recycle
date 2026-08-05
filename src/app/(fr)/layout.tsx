import type { Metadata, Viewport } from "next";

// Self-hosted fonts (no external requests) — Space Grotesk (display),
// IBM Plex Sans (body), IBM Plex Mono (utility / data labels).
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

import "../globals.css";

import { site } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_URL } from "@/lib/seo";
import { gtmInlineScript } from "@/lib/gtm";
import { SiteBody } from "@/components/layout/SiteBody";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "SunTech Recycle — Recyclage d’électronique certifié R2v3, ITAD et destruction de données | Grand Montréal",
    template: "%s",
  },
  description: getDictionary("fr").common.siteDescription,
  applicationName: site.name,
  authors: [{ name: site.name }],
  alternates: { canonical: "/fr" },
  openGraph: { type: "website", siteName: site.name, locale: "fr_CA" },
};

export const viewport: Viewport = {
  themeColor: "#0B0F0D",
  width: "device-width",
  initialScale: 1,
};

export default function FrRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr-CA">
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: gtmInlineScript }} />
        {/* End Google Tag Manager */}
        {/* Add `.js` before paint so reveal elements start hidden only when JS
            can animate them — content stays visible without JavaScript. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <SiteBody locale="fr">{children}</SiteBody>
      </body>
    </html>
  );
}
