import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";
import { withPayload } from "@payloadcms/next/withPayload";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Redirects for URLs that existed on the previous version of the site.
 * Location pages that were name-swapped templates (Montréal neighbourhoods,
 * US cities, a few Canadian cities without real service content) now point
 * to the page that genuinely describes service there. Keep this list when
 * editing: removing an entry breaks links and search equity.
 */

/** Old English-slug French service URLs → translated slugs (previous release). */
const FR_SERVICES: Record<string, string> = {
  "electronics-recycling": "recyclage-electronique",
  "secure-data-destruction": "destruction-securisee-de-donnees",
  itad: "disposition-actifs-ti",
  "data-center-decommissioning": "demantelement-centre-de-donnees",
};

/** Place slugs whose French form differs. */
const FR_PLACES: Record<string, string> = {
  "united-states": "etats-unis",
  "quebec-city": "ville-de-quebec",
};

const MONTREAL_NEIGHBOURHOODS = [
  "ville-marie",
  "le-plateau-mont-royal",
  "mile-end",
  "griffintown",
  "saint-laurent",
  "ahuntsic-cartierville",
  "anjou",
  "rosemont-la-petite-patrie",
  "hochelaga-maisonneuve",
  "villeray-saint-michel",
  "cote-des-neiges-ndg",
  "outremont",
  "verdun",
  "lasalle",
  "lachine",
  "saint-leonard",
  "montreal-nord",
  "riviere-des-prairies",
  "le-sud-ouest",
  "westmount",
  "cote-saint-luc",
  "mont-royal",
];
const WEST_ISLAND = ["dorval", "pierrefonds-roxboro", "dollard-des-ormeaux", "kirkland"];
const US_CITIES = [
  "new-york",
  "los-angeles",
  "chicago",
  "houston",
  "phoenix",
  "philadelphia",
  "san-antonio",
  "san-diego",
  "dallas",
  "austin",
  "san-jose",
  "jacksonville",
  "columbus",
  "boston",
  "seattle",
  "denver",
  "atlanta",
  "miami",
  "detroit",
  "minneapolis",
  "charlotte",
  "washington-dc",
];

/** Old location slug → current location slug (English form). */
const LOCATION_MOVES: Record<string, string> = {
  ...Object.fromEntries(MONTREAL_NEIGHBOURHOODS.map((s) => [s, "montreal"])),
  ...Object.fromEntries(WEST_ISLAND.map((s) => [s, "pointe-claire"])),
  ...Object.fromEntries(US_CITIES.map((s) => [s, "united-states"])),
  "kitchener-waterloo": "ontario",
  "trois-rivieres": "quebec",
  winnipeg: "canada",
  halifax: "canada",
};

const fr = (slug: string) => FR_PLACES[slug] ?? slug;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Branded, bilingual 404 for any unmatched URL (the site has one root
  // layout per language, so there is no shared app/not-found).
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: path.resolve(dirname),
  },
  async redirects() {
    const locationMoves = Object.entries(LOCATION_MOVES).flatMap(([from, to]) => [
      { source: `/locations/${from}`, destination: `/locations/${to}`, permanent: true },
      { source: `/fr/emplacements/${from}`, destination: `/fr/emplacements/${fr(to)}`, permanent: true },
      { source: `/fr/locations/${from}`, destination: `/fr/emplacements/${fr(to)}`, permanent: true },
    ]);
    const serviceRedirects = Object.entries(FR_SERVICES).map(([en, frSlug]) => ({
      source: `/fr/services/${en}`,
      destination: `/fr/services/${frSlug}`,
      permanent: true,
    }));
    const placeRedirects = Object.entries(FR_PLACES).flatMap(([en, frSlug]) => [
      { source: `/fr/emplacements/${en}`, destination: `/fr/emplacements/${frSlug}`, permanent: true },
      { source: `/fr/locations/${en}`, destination: `/fr/emplacements/${frSlug}`, permanent: true },
    ]);

    return [
      // Specific slug redirects must precede the generic catch-alls below.
      ...locationMoves,
      ...serviceRedirects,
      ...placeRedirects,
      // Metal recycling is now part of material recovery.
      { source: "/services/metal-recycling", destination: "/services/material-recovery", permanent: true },
      { source: "/fr/services/metal-recycling", destination: "/fr/services/recuperation-des-matieres", permanent: true },
      { source: "/fr/services/recyclage-de-metaux", destination: "/fr/services/recuperation-des-matieres", permanent: true },
      // The R2v3 page became the certifications page (R2v3, ISO 14001, ISO 45001).
      { source: "/r2v3-certification", destination: "/certifications", permanent: true },
      { source: "/fr/certification-r2v3", destination: "/fr/certifications", permanent: true },
      { source: "/fr/r2v3-certification", destination: "/fr/certifications", permanent: true },
      // Old English-slug French section URLs → French slugs.
      { source: "/fr/about", destination: "/fr/a-propos", permanent: true },
      { source: "/fr/locations", destination: "/fr/emplacements", permanent: true },
      { source: "/fr/locations/:city", destination: "/fr/emplacements/:city", permanent: true },
      { source: "/fr/materials", destination: "/fr/matieres", permanent: true },
      { source: "/fr/industries", destination: "/fr/secteurs", permanent: true },
      { source: "/fr/collection", destination: "/fr/collecte", permanent: true },
      { source: "/fr/collection/thank-you", destination: "/fr/collecte/merci", permanent: true },
      { source: "/fr/collecte/thank-you", destination: "/fr/collecte/merci", permanent: true },
      { source: "/fr/contact/thank-you", destination: "/fr/contact/merci", permanent: true },
      { source: "/fr/collection/:path*", destination: "/fr/collecte/:path*", permanent: true },
      { source: "/fr/community-impact", destination: "/fr/impact-communautaire", permanent: true },
      // FAQ section: French URLs use /fr/faq.
      { source: "/fr/faqs", destination: "/fr/faq", permanent: true },
      { source: "/fr/faqs/:path*", destination: "/fr/faq/:path*", permanent: true },
      { source: "/faq", destination: "/faqs", permanent: true },
    ];
  },
};

// Payload CMS admin (/admin) and its REST API (/api/<collection>).
export default withPayload(nextConfig, { devBundleServerPackages: false });
