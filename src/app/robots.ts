import type { MetadataRoute } from "next";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Conversion pages are noindex; keep them out of crawl budget too.
        disallow: ["/collection/thank-you", "/contact/thank-you", "/fr/collecte/merci", "/fr/contact/merci"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
