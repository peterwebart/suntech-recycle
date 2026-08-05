import type { NextConfig } from "next";

/** English service slug → French slug (must mirror FR_SUB in src/i18n/config.ts). */
const FR_SERVICES: Record<string, string> = {
  "electronics-recycling": "recyclage-electronique",
  "secure-data-destruction": "destruction-securisee-de-donnees",
  itad: "disposition-actifs-ti",
  "data-center-decommissioning": "demantelement-centre-de-donnees",
  "metal-recycling": "recyclage-de-metaux",
};
const FR_PLACES: Record<string, string> = {
  "united-states": "etats-unis",
  "quebec-city": "ville-de-quebec",
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    const serviceRedirects = Object.entries(FR_SERVICES).flatMap(([en, fr]) => [
      // Old English-slug French service URLs → translated slugs.
      { source: `/fr/services/${en}`, destination: `/fr/services/${fr}`, permanent: true },
    ]);
    const placeRedirects = Object.entries(FR_PLACES).flatMap(([en, fr]) => [
      { source: `/fr/emplacements/${en}`, destination: `/fr/emplacements/${fr}`, permanent: true },
      { source: `/fr/locations/${en}`, destination: `/fr/emplacements/${fr}`, permanent: true },
    ]);

    return [
      // Specific slug redirects must precede the generic :city catch-all below.
      ...serviceRedirects,
      ...placeRedirects,
      // Old English-slug French section URLs → French slugs.
      { source: "/fr/about", destination: "/fr/a-propos", permanent: true },
      { source: "/fr/locations", destination: "/fr/emplacements", permanent: true },
      { source: "/fr/locations/:city", destination: "/fr/emplacements/:city", permanent: true },
      { source: "/fr/collection", destination: "/fr/collecte", permanent: true },
      { source: "/fr/collection/thank-you", destination: "/fr/collecte/merci", permanent: true },
      { source: "/fr/collecte/thank-you", destination: "/fr/collecte/merci", permanent: true },
      { source: "/fr/contact/thank-you", destination: "/fr/contact/merci", permanent: true },
      { source: "/fr/collection/:path*", destination: "/fr/collecte/:path*", permanent: true },
      { source: "/fr/r2v3-certification", destination: "/fr/certification-r2v3", permanent: true },
      { source: "/fr/community-impact", destination: "/fr/impact-communautaire", permanent: true },
    ];
  },
};

export default nextConfig;
