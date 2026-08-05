import type { Metadata } from "next";
import { site, fullAddress } from "@/data/site";
import type { Service } from "@/data/services";
import type { Location } from "@/data/locations";
import { lp, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? site.url
).replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

const DEFAULT_OG = "/images/suntech-homepage-hero.jpg";

type BuildMetaArgs = {
  title: string;
  description: string;
  /** Unprefixed canonical path, e.g. "/services/itad" or "/". */
  path: string;
  /** Locale of the page being rendered. */
  locale?: Locale;
  image?: string;
  /** Pass false for utility pages that should not be indexed. */
  index?: boolean;
};

/** hreflang alternates for an unprefixed path: one entry per locale + x-default. */
function languageAlternates(path: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of locales) out[l] = absoluteUrl(lp(l, path));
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
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: site.name,
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      images: [{ url: absoluteUrl(image), width: 1200, height: 675, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

/* ── JSON-LD builders ───────────────────────────────────────────────────── */

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

export function organizationSchema(locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    description: getDictionary(locale).common.siteDescription,
    name: site.name,
    legalName: site.legalName,
    url: SITE_URL,
    slogan: site.tagline,
    email: site.email,
    telephone: site.phone.tel,
    address: postalAddress,
    areaServed: [
      "Montréal",
      "Laval",
      "Longueuil",
      "Brossard",
      "Boucherville",
      "Saint-Hubert",
      "Terrebonne",
      "Pointe-Claire",
      "Québec",
    ],
    knowsAbout: [
      "IT Asset Disposition",
      "Secure Data Destruction",
      "Electronics Recycling",
      "Data Centre Decommissioning",
      "Metal Recycling",
      "Circular Economy",
      "ESG",
    ],
    sameAs: [site.social.linkedin],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: "SERI R2v3 Certified Electronics Recycler",
      url: "https://sustainableelectronics.org/",
    },
  };
}

export function localBusinessSchema(locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "RecyclingCenter",
    "@id": `${SITE_URL}/#localbusiness`,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    name: site.name,
    image: absoluteUrl(DEFAULT_OG),
    url: SITE_URL,
    email: site.email,
    telephone: site.phone.tel,
    priceRange: "$$",
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
    currenciesAccepted: "CAD",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    // Geo targeting: 120 km service radius around the Longueuil facility.
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: site.geo.lat,
        longitude: site.geo.lng,
      },
      geoRadius: "120000",
    },
    description: getDictionary(locale).common.siteDescription,
  };
}

/** WebSite node — declares the site and its language to search/AI crawlers. */
export function webSiteSchema(locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: absoluteUrl(lp(locale, "/")),
    name: site.name,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    description: getDictionary(locale).common.siteDescription,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function serviceSchema(service: Service, locale: Locale = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.seo.description,
    url: absoluteUrl(lp(locale, `/services/${service.slug}`)),
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "AdministrativeArea", name: "Greater Montréal, Québec" },
  };
}

export function locationBusinessSchema(location: Location, locale: Locale = "en") {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "RecyclingCenter",
    name: `${site.name} — ${location.name}`,
    image: absoluteUrl(DEFAULT_OG),
    url: absoluteUrl(lp(locale, `/locations/${location.slug}`)),
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    email: site.email,
    telephone: site.phone.tel,
    address: { ...postalAddress, addressLocality: site.address.locality },
    areaServed: { "@type": "City", name: `${location.name}, QC` },
    description: location.intro,
  };
  return schema;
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

export const napText = fullAddress;
