import type { Metadata, Viewport } from "next";

// Self-hosted IBM Plex Sans (no external font requests).
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";

import "../globals.css";

import { site } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_URL } from "@/lib/seo";
import { gtmInlineScript } from "@/lib/gtm";
import { SiteBody } from "@/components/layout/SiteBody";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Suntech Recycle | Commercial Electronics Recycling, ITAD & Data Destruction in Canada",
    template: "%s",
  },
  description: getDictionary("en").common.siteDescription,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_CA" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function EnRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA">
      <head>
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: gtmInlineScript }} />
        {/* End Google Tag Manager */}
      </head>
      <body>
        <SiteBody locale="en">{children}</SiteBody>
      </body>
    </html>
  );
}
