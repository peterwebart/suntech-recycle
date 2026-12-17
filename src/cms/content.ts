/**
 * The content types the CMS manages, with their built-in (seed) content.
 * Shared by the admin schema (src/cms/collections/*), the first-run seed
 * (src/cms/seed.ts) and the site's content loader (src/content/source.ts).
 *
 * Catalogue pages (services, materials, industries, locations) are created by
 * code, because each one has a route and a place in the navigation; in the
 * admin their wording can be edited but pages cannot be added or deleted.
 * FAQs and guides can be added, edited and unpublished freely.
 */
import type { Field } from "payload";
import {
  allServiceEntries,
  allMaterialEntries,
  allIndustryEntries,
  allCityEntries,
  allRegionEntries,
} from "@/content";
import { SERVICES, MATERIALS, INDUSTRIES, LOCATIONS, FAQ_HUBS_REG, type Bi } from "@/content/registry";
import { HOME } from "@/content/pages/home";
import { ABOUT, CONTACT, COLLECTION, COMMUNITY } from "@/content/pages/company";
import { CERT_PAGE, CERT_SECTION, CERTIFICATIONS } from "@/content/certifications";
import { FAQ_CATEGORIES } from "@/content/faqs/meta";
import type { L } from "@/content/types";
import { inferFields, mergeSamples, omitKeys, toCms, type Json } from "./infer";

/* ── Catalogue collections ─────────────────────────────────────────────── */
type CatalogueDef = {
  slug: "services" | "materials" | "industries" | "cities" | "regions";
  labels: { singular: string; plural: string };
  /** English URL section. */
  section: "services" | "materials" | "industries" | "locations";
  entries: () => { slug: string; copy: L<object> }[];
  label: (slug: string) => Bi | undefined;
  description: string;
};

const labelIn = (list: { slug: string; label: Bi }[]) => (slug: string) => list.find((e) => e.slug === slug)?.label;

export const CATALOGUE: CatalogueDef[] = [
  {
    slug: "services",
    labels: { singular: "Service page", plural: "Service pages" },
    section: "services",
    entries: allServiceEntries,
    label: labelIn(SERVICES),
    description: "Wording of the service pages, in English and French. FAQs shown on these pages are managed under FAQs.",
  },
  {
    slug: "materials",
    labels: { singular: "Material page", plural: "Material pages" },
    section: "materials",
    entries: allMaterialEntries,
    label: labelIn(MATERIALS),
    description: "Wording of the scrap material pages. Never publish prices, per-pound rates or unconfirmed accepted grades.",
  },
  {
    slug: "industries",
    labels: { singular: "Industry page", plural: "Industry pages" },
    section: "industries",
    entries: allIndustryEntries,
    label: labelIn(INDUSTRIES),
    description: "Wording of the industry pages.",
  },
  {
    slug: "cities",
    labels: { singular: "City page", plural: "City pages" },
    section: "locations",
    entries: allCityEntries,
    label: labelIn(LOCATIONS),
    description: "Wording of the city and area pages. Do not imply an office or a service that has not been confirmed for that area.",
  },
  {
    slug: "regions",
    labels: { singular: "Province or country page", plural: "Province and country pages" },
    section: "locations",
    entries: allRegionEntries,
    label: labelIn(LOCATIONS),
    description: "Wording of the province and country pages.",
  },
];

/** English and French tabs with the same fields, inferred from the seed copy. */
export function copyTabs(samples: object[], omit: string[] = ["faqs"]): Field {
  const fields = inferFields(mergeSamples(samples as Json[]), omit);
  return {
    type: "tabs",
    tabs: [
      { name: "en", label: "English", fields: structuredClone(fields) },
      { name: "fr", label: "Français (Québec)", fields: structuredClone(fields) },
    ],
  };
}

export function catalogueSamples(def: CatalogueDef): object[] {
  return def.entries().flatMap((e) => [e.copy.en, e.copy.fr]);
}

export function catalogueSeedDocs(def: CatalogueDef) {
  return def.entries().map((e) => ({
    title: def.label(e.slug)?.en ?? e.slug,
    slug: e.slug,
    en: toCms(omitKeys(e.copy.en, ["faqs"])),
    fr: toCms(omitKeys(e.copy.fr, ["faqs"])),
  }));
}

/* ── Site pages (globals) ──────────────────────────────────────────────── */
export type PageKey = "home" | "about" | "contact" | "collection-page" | "community" | "certifications-page" | "certifications-section";

export const PAGES: { slug: PageKey; label: string; seed: L<object>; description: string }[] = [
  { slug: "home", label: "Homepage", seed: HOME, description: "Homepage wording. FAQs on the homepage are managed under FAQs (placement: Homepage)." },
  { slug: "about", label: "About page", seed: ABOUT, description: "About page wording." },
  { slug: "contact", label: "Contact page", seed: CONTACT, description: "Contact page wording. Do not add contact addresses that are not in use." },
  { slug: "collection-page", label: "Collection request page", seed: COLLECTION, description: "Wording around the collection and quote request form." },
  { slug: "community", label: "Community impact page", seed: COMMUNITY, description: "Community impact page wording. Publish figures only when they are supported by records." },
  { slug: "certifications-page", label: "Certifications page", seed: CERT_PAGE, description: "Certifications page wording. Certificate details are under Certificates." },
  { slug: "certifications-section", label: "Certifications section", seed: CERT_SECTION, description: "The certifications band shown on the homepage and other pages." },
];

export function pageSeedDoc(key: PageKey) {
  const p = PAGES.find((x) => x.slug === key)!;
  return { en: toCms(omitKeys(p.seed.en, ["faqs"])), fr: toCms(omitKeys(p.seed.fr, ["faqs"])) };
}

/* ── Certificates ──────────────────────────────────────────────────────── */
export const CERT_KEYS = ["r2v3", "iso14001", "iso45001"] as const;

export const certDetailFields: Field[] = [
  { name: "certificateNumber", label: "Certificate number", type: "text" },
  { name: "legalEntity", label: "Legal entity", type: "text", admin: { description: "Exactly as printed on the certificate." } },
  { name: "facility", label: "Facility address", type: "text" },
  { name: "issued", label: "Issue date", type: "text", admin: { description: "As printed on the certificate." } },
  { name: "validUntil", label: "Valid until", type: "text", admin: { description: "As printed on the certificate." } },
  { name: "scopeEn", label: "Scope (English)", type: "textarea" },
  { name: "scopeFr", label: "Scope (French)", type: "textarea" },
  {
    name: "r2Appendices",
    label: "R2v3 appendices",
    type: "text",
    admin: { description: "R2v3 only: the appendices listed on the certificate, for example “A, B, E”. Leave empty until confirmed." },
  },
];

export function certSeedDoc() {
  const doc: Record<string, Json> = {};
  for (const c of CERTIFICATIONS) {
    doc[c.key] = {
      details: {
        certificateNumber: c.details.certificateNumber,
        legalEntity: c.details.legalEntity,
        facility: c.details.facility,
        issued: c.details.issued,
        validUntil: c.details.validUntil,
        scopeEn: c.details.scope?.en ?? null,
        scopeFr: c.details.scope?.fr ?? null,
        r2Appendices: c.details.r2Appendices?.join(", ") ?? null,
      },
      en: toCms(c.copy.en as unknown as Json),
      fr: toCms(c.copy.fr as unknown as Json),
    };
  }
  return doc;
}

export const certCopySamples = () => CERTIFICATIONS.flatMap((c) => [c.copy.en, c.copy.fr]);

/* ── FAQ placements ────────────────────────────────────────────────────── */
export const PAGE_PLACEMENTS: { value: string; label: string }[] = [
  { value: "page:home", label: "Homepage" },
  { value: "page:about", label: "About page" },
  { value: "page:contact", label: "Contact page" },
  { value: "page:collection", label: "Collection request page" },
  { value: "page:certifications", label: "Certifications page" },
];

export function placementOptions(): { value: string; label: string }[] {
  return [
    ...FAQ_HUBS_REG.map((h) => ({ value: `hub:${h.slug}`, label: `FAQ page: ${h.label.en}` })),
    ...PAGE_PLACEMENTS,
    ...SERVICES.map((s) => ({ value: `service:${s.slug}`, label: `Service: ${s.label.en}` })),
    ...MATERIALS.map((s) => ({ value: `material:${s.slug}`, label: `Material: ${s.label.en}` })),
    ...INDUSTRIES.map((s) => ({ value: `industry:${s.slug}`, label: `Industry: ${s.label.en}` })),
    ...LOCATIONS.map((s) => ({ value: `location:${s.slug}`, label: `Location: ${s.label.en}` })),
  ];
}

export const categoryOptions = () =>
  Object.entries(FAQ_CATEGORIES).map(([value, label]) => ({ value, label: label.en }));

export const INTENT_OPTIONS = [
  { label: "Transactional", value: "transactional" },
  { label: "Commercial investigation", value: "commercial" },
  { label: "Informational", value: "informational" },
  { label: "Local", value: "local" },
];

export const STATUS_OPTIONS = [
  { label: "Published", value: "published" },
  { label: "Draft", value: "draft" },
];

export const VERIFICATION_OPTIONS = [
  { label: "Verified by Suntech", value: "verified" },
  { label: "Needs business confirmation", value: "needs-confirmation" },
];
