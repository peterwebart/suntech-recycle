export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** First path segment: English (canonical) → French slug. */
const FR_SEG: Record<string, string> = {
  about: "a-propos",
  locations: "emplacements",
  collection: "collecte",
  "r2v3-certification": "certification-r2v3",
  "community-impact": "impact-communautaire",
};
const EN_SEG: Record<string, string> = Object.fromEntries(
  Object.entries(FR_SEG).map(([en, fr]) => [fr, en]),
);

/**
 * Second path segment, keyed by the ENGLISH first segment.
 * Place names are proper nouns and intentionally identical in French
 * (Montréal, Toronto, Boston…) — only genuinely English forms are translated.
 */
const FR_SUB: Record<string, Record<string, string>> = {
  services: {
    "electronics-recycling": "recyclage-electronique",
    "secure-data-destruction": "destruction-securisee-de-donnees",
    itad: "disposition-actifs-ti",
    "data-center-decommissioning": "demantelement-centre-de-donnees",
    "metal-recycling": "recyclage-de-metaux",
  },
  locations: {
    "united-states": "etats-unis",
    "quebec-city": "ville-de-quebec",
  },
  collection: { "thank-you": "merci" },
  contact: { "thank-you": "merci" },
};
const EN_SUB: Record<string, Record<string, string>> = Object.fromEntries(
  Object.entries(FR_SUB).map(([section, map]) => [
    section,
    Object.fromEntries(Object.entries(map).map(([en, fr]) => [fr, en])),
  ]),
);

/** Translate an English sub-slug to French. Unknown slugs pass through. */
export function frSubSlug(section: string, slug: string): string {
  return FR_SUB[section]?.[slug] ?? slug;
}

/** Translate a French sub-slug back to its English (canonical) form. */
export function enSubSlug(section: string, slug: string): string {
  return EN_SUB[section]?.[slug] ?? slug;
}

/** French sub-slugs for a section, in the same order as the English input. */
export function frSubSlugs(section: string, slugs: string[]): string[] {
  return slugs.map((s) => frSubSlug(section, s));
}

function splitQuery(path: string): [string, string] {
  const i = path.search(/[?#]/);
  return i === -1 ? [path, ""] : [path.slice(0, i), path.slice(i)];
}

/**
 * Build a locale-aware path from an English (canonical) path.
 * Default locale stays unprefixed; French is prefixed AND slug-translated at
 * both the first and second segment.
 *   lp("fr", "/about")                  → "/fr/a-propos"
 *   lp("fr", "/services/itad")          → "/fr/services/disposition-actifs-ti"
 *   lp("fr", "/locations/montreal")     → "/fr/emplacements/montreal"
 *   lp("fr", "/collection/thank-you")   → "/fr/collecte/merci"
 */
export function lp(locale: Locale, path: string): string {
  const [rawPath, query] = splitQuery(!path ? "/" : path);
  const clean = !rawPath || rawPath === "/" ? "" : rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  if (locale === defaultLocale) return (clean === "" ? "/" : clean) + query;

  const segs = clean.split("/").filter(Boolean);
  if (segs.length) {
    const enFirst = segs[0];
    if (segs.length > 1) segs[1] = frSubSlug(enFirst, segs[1]);
    segs[0] = FR_SEG[enFirst] ?? enFirst;
  }
  return `/${locale}${segs.length ? `/${segs.join("/")}` : ""}` + query;
}

/** Swap locale on a live pathname, translating slugs both ways. */
export function switchLocalePath(pathname: string, next: Locale): string {
  const [rawPath, query] = splitQuery(pathname);
  const parts = (rawPath || "/").split("/").filter(Boolean);
  let current: Locale = defaultLocale;
  if (parts.length && isLocale(parts[0])) {
    current = parts[0];
    if (parts[0] !== defaultLocale) parts.shift();
  }
  // Reverse-translate French slugs back to the English canonical form.
  if (current === "fr" && parts.length) {
    const enFirst = EN_SEG[parts[0]] ?? parts[0];
    if (parts.length > 1) parts[1] = enSubSlug(enFirst, parts[1]);
    parts[0] = enFirst;
  }
  const enPath = parts.length ? `/${parts.join("/")}` : "/";
  return lp(next, enPath) + query;
}

export const localeLabels: Record<Locale, { short: string; long: string }> = {
  en: { short: "EN", long: "English" },
  fr: { short: "FR", long: "Français" },
};
