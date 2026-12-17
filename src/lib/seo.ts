import type { Metadata } from "next";
import { site } from "@/data/site";
import { CERTIFICATIONS } from "@/content/certifications";
import type { Faq } from "@/content/types";
import { lp, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? site.url).replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Default social image: a genuine Suntech photograph. */
const DEFAULT_OG = { src: "/images/suntech-pallet-collection.jpg", width: 1600, height: 900 };
const LOGO_URL = "/brand/suntech-logo.png";

type BuildMetaArgs = {
  title: string;
  description: string;
  /** Unprefixed canonical (English) path, e.g. "/services/itad" or "/". */
  path: string;
  locale?: Locale;
  image?: { src: string; width: number; height: number };
  /** false for utility pages that must not be indexed. */
  index?: boolean;
};

/** hreflang alternates for an unprefixed path: one entry per locale + x-default. */
export function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) out[l === "fr" ? "fr-CA" : "en-CA"] = absoluteUrl(lp(l, path));
  out["x-default"] = absoluteUrl(lp("en", path));
  return out;
}

export function buildMetadata({
  title,
  description,
  path,
  locale = "en",
  image = DEFAULT_OG,
  index = true,
}: BuildMetaArgs): Metadata {
  const url = absoluteUrl(lp(locale, path));
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      alternateLocale: locale === "fr" ? ["en_CA"] : ["fr_CA"],
      images: [{ url: absoluteUrl(image.src), width: image.width, height: image.height }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image.src)],
    },
  };
}

/* ── JSON-LD builders ───────────────────────────────────────────────────── */

const lang = (locale: Locale) => (locale === "fr" ? "fr-CA" : "en-CA");

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

/** Certifications as credentials. Only standards Suntech holds, no details invented. */
function credentials(locale: Locale) {
  return CERTIFICATIONS.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "certification",
    name: `${c.copy[locale].name}: ${c.copy[locale].subtitle}`,
    ...(c.copy[locale].issuer ? { recognizedBy: { "@type": "Organization", name: c.copy[locale].issuer } } : {}),
    ...(c.key === "r2v3"
      ? { recognizedBy: { "@type": "Organization", name: "Sustainable Electronics Recycling International (SERI)" } }
      : {}),
  }));
}

export function organizationSchema(locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: site.name,
    url: SITE_URL,
    logo: absoluteUrl(LOGO_URL),
    description: getDictionary(locale).common.siteDescription,
    email: site.email,
    telephone: site.phone.tel,
    address: postalAddress,
    areaServed: { "@type": "Country", name: "Canada" },
    knowsLanguage: ["en-CA", "fr-CA"],
    hasCredential: credentials(locale),
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}

/** The Longueuil facility is Suntech's only physical location. */
export function localBusinessSchema(locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "RecyclingCenter",
    "@id": `${SITE_URL}/#facility`,
    name: site.name,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    url: absoluteUrl(lp(locale, "/")),
    image: absoluteUrl(DEFAULT_OG.src),
    logo: absoluteUrl(LOGO_URL),
    email: site.email,
    telephone: site.phone.tel,
    address: postalAddress,
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...site.openingHours.days],
        opens: site.openingHours.opens,
        closes: site.openingHours.closes,
      },
    ],
    description: getDictionary(locale).common.siteDescription,
  };
}

export function webSiteSchema(locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: absoluteUrl(lp(locale, "/")),
    name: site.name,
    inLanguage: lang(locale),
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/** A service, optionally scoped to a place (used on city and province pages). */
export function serviceSchema({
  name,
  description,
  path,
  locale,
  areaServed,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
  areaServed?: { type: "City" | "State" | "Country"; name: string };
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: serviceType ?? name,
    description,
    url: absoluteUrl(lp(locale, path)),
    inLanguage: lang(locale),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: areaServed
      ? { "@type": areaServed.type, name: areaServed.name }
      : { "@type": "Country", name: "Canada" },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1") },
    })),
  };
}

export function articleSchema({
  headline,
  description,
  path,
  locale,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  path: string;
  locale: Locale;
  datePublished: string;
  dateModified: string;
}) {
  const url = absoluteUrl(lp(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    datePublished,
    dateModified,
    mainEntityOfPage: url,
    url,
    author: { "@type": "Organization", name: site.name, url: absoluteUrl("/") },
    publisher: { "@type": "Organization", name: site.name, url: absoluteUrl("/"), logo: { "@type": "ImageObject", url: absoluteUrl("/brand/suntech-logo.png") } },
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.path),
    })),
  };
}
