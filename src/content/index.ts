/**
 * Server-side content access. Import from page and view components only
 * (never from client components): it pulls in all page copy.
 */
import { SERVICES, MATERIALS, INDUSTRIES, LOCATIONS, type RegEntry } from "@/content/registry";
import type { ServiceEntry, MaterialEntry, IndustryEntry, CityEntry, RegionEntry } from "@/content/types";
import { RECYCLING_SERVICES } from "@/content/services/recycling";
import { SECURITY_SERVICES } from "@/content/services/security";
import { SCRAP_SERVICES } from "@/content/services/scrap";
import { MATERIALS_BOARDS } from "@/content/materials/boards";
import { MATERIALS_SYSTEMS } from "@/content/materials/systems";
import { MATERIALS_OTHER } from "@/content/materials/other";
import { INDUSTRY_ENTRIES } from "@/content/industries";
import { REGIONS } from "@/content/locations/regions";
import { QUEBEC_CITIES } from "@/content/locations/quebec";
import { ALBERTA_CITIES } from "@/content/locations/alberta";
import { SASKATCHEWAN_CITIES } from "@/content/locations/saskatchewan";
import { BC_CITIES } from "@/content/locations/british-columbia";
import { ONTARIO_CITIES } from "@/content/locations/ontario";

const serviceEntries: ServiceEntry[] = [...RECYCLING_SERVICES, ...SECURITY_SERVICES, ...SCRAP_SERVICES];
const materialEntries: MaterialEntry[] = [...MATERIALS_BOARDS, ...MATERIALS_SYSTEMS, ...MATERIALS_OTHER];
const industryEntries: IndustryEntry[] = INDUSTRY_ENTRIES;
const cityEntries: CityEntry[] = [
  ...QUEBEC_CITIES,
  ...ALBERTA_CITIES,
  ...SASKATCHEWAN_CITIES,
  ...BC_CITIES,
  ...ONTARIO_CITIES,
];
const regionEntries: RegionEntry[] = REGIONS;

/* ── Build-time integrity checks ─────────────────────────────────────── */
function assertMatches(section: string, reg: RegEntry[], slugs: string[]) {
  const r = new Set(reg.map((e) => e.slug));
  const c = new Set(slugs);
  const missing = [...r].filter((s) => !c.has(s));
  const extra = [...c].filter((s) => !r.has(s));
  const dupes = slugs.filter((s, i) => slugs.indexOf(s) !== i);
  if (missing.length || extra.length || dupes.length) {
    throw new Error(
      `[content] ${section} out of sync with registry. Missing content: ${missing.join(", ") || "none"}. ` +
        `Not in registry: ${extra.join(", ") || "none"}. Duplicates: ${dupes.join(", ") || "none"}.`,
    );
  }
}
assertMatches("services", SERVICES, serviceEntries.map((e) => e.slug));
assertMatches("materials", MATERIALS, materialEntries.map((e) => e.slug));
assertMatches("industries", INDUSTRIES, industryEntries.map((e) => e.slug));
assertMatches(
  "locations",
  LOCATIONS,
  [...cityEntries.map((e) => e.slug), ...regionEntries.map((e) => e.slug)],
);

/** Every cross-reference must point at a registered page. */
function assertRefs(from: string, refs: string[], reg: RegEntry[]) {
  const ok = new Set(reg.map((e) => e.slug));
  const bad = refs.filter((r) => !ok.has(r));
  if (bad.length) throw new Error(`[content] ${from} links to unknown slugs: ${bad.join(", ")}`);
}
for (const s of serviceEntries) {
  assertRefs(`service ${s.slug}`, s.relatedServices, SERVICES);
  assertRefs(`service ${s.slug}`, s.relatedMaterials, MATERIALS);
  assertRefs(`service ${s.slug}`, s.relatedIndustries, INDUSTRIES);
}
for (const m of materialEntries) {
  assertRefs(`material ${m.slug}`, m.relatedMaterials, MATERIALS);
  assertRefs(`material ${m.slug}`, m.relatedServices, SERVICES);
}
for (const i of industryEntries) {
  assertRefs(`industry ${i.slug}`, i.relatedServices, SERVICES);
  assertRefs(`industry ${i.slug}`, i.relatedMaterials, MATERIALS);
}
for (const c of cityEntries) assertRefs(`city ${c.slug}`, c.nearby, LOCATIONS);

/* ── Accessors ───────────────────────────────────────────────────────── */
const isPublished = (reg: RegEntry[], slug: string) => reg.find((e) => e.slug === slug)?.status === "published";

export const getServiceEntry = (slug: string) => serviceEntries.find((e) => e.slug === slug);
export const getMaterialEntry = (slug: string) => materialEntries.find((e) => e.slug === slug);
export const getIndustryEntry = (slug: string) => industryEntries.find((e) => e.slug === slug);
export const getCityEntry = (slug: string) => cityEntries.find((e) => e.slug === slug);
export const getRegionEntry = (slug: string) => regionEntries.find((e) => e.slug === slug);

export const publishedServiceSlugs = () => SERVICES.filter((e) => e.status === "published").map((e) => e.slug);
export const publishedMaterialSlugs = () => MATERIALS.filter((e) => e.status === "published").map((e) => e.slug);
export const publishedIndustrySlugs = () => INDUSTRIES.filter((e) => e.status === "published").map((e) => e.slug);
export const publishedLocationSlugs = () => LOCATIONS.filter((e) => e.status === "published").map((e) => e.slug);

export const citiesInProvince = (code: string) =>
  cityEntries.filter((c) => c.province === code && isPublished(LOCATIONS, c.slug));

/** Only cross-links to published pages are rendered. */
export const onlyPublished = {
  services: (slugs: string[]) => slugs.filter((s) => isPublished(SERVICES, s)),
  materials: (slugs: string[]) => slugs.filter((s) => isPublished(MATERIALS, s)),
  industries: (slugs: string[]) => slugs.filter((s) => isPublished(INDUSTRIES, s)),
  locations: (slugs: string[]) => slugs.filter((s) => isPublished(LOCATIONS, s)),
};

export const allServiceEntries = () => serviceEntries;
export const allMaterialEntries = () => materialEntries;
export const allIndustryEntries = () => industryEntries;
export const allCityEntries = () => cityEntries;
export const allRegionEntries = () => regionEntries;
