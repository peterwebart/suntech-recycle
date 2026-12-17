import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Thank-you pages are noindex; the API only accepts form posts; /admin is the CMS.
        disallow: ["/api/", "/admin", "/collection/thank-you", "/contact/thank-you", "/fr/collecte/merci", "/fr/contact/merci"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
