/**
 * Content loader for pages: the built-in content (src/content/**) overlaid
 * with whatever has been edited in the CMS.
 *
 * - Without DATABASE_URI/PAYLOAD_SECRET, during `next build`, or if the
 *   database cannot be reached, pages use the built-in content.
 * - Pages are regenerated in the background (ISR) and immediately after an
 *   edit in the admin (see src/cms/hooks.ts).
 * - FAQs shown on a page come from the FAQ collection (placement = that page),
 *   filtered to Published + Verified.
 */
import { cache } from "react";
import type { CollectionSlug, GlobalSlug } from "payload";
import {
  getServiceEntry,
  getMaterialEntry,
  getIndustryEntry,
  getCityEntry,
  getRegionEntry,
  allServiceEntries,
  allMaterialEntries,
  allIndustryEntries,
} from "@/content";
import { allFaqSeed, isPublic } from "@/content/faqs";
import { GUIDES } from "@/content/guides";
import { HOME } from "@/content/pages/home";
import { ABOUT, CONTACT, COLLECTION, COMMUNITY } from "@/content/pages/company";
import { CERT_PAGE, CERT_SECTION, CERTIFICATIONS, type CertEntry } from "@/content/certifications";
import type { Faq, FaqCategory, FaqEntry, GuideEntry, L, ServiceEntry, MaterialEntry, IndustryEntry, CityEntry, RegionEntry } from "@/content/types";
import { cmsReadable } from "@/cms/env";
import { fromCms, overlay } from "@/cms/infer";
import { PAGES, type PageKey } from "@/cms/content";
import { faqAnchor } from "@/content/faqs/meta";

type Doc = Record<string, unknown>;

type CmsSnapshot = {
  catalogue: Record<"services" | "materials" | "industries" | "cities" | "regions", Map<string, Doc>>;
  faqs: Doc[];
  guides: Doc[];
  globals: Partial<Record<PageKey | "certificates", Doc>>;
};

/** One read of everything editable, shared by all components of a render. */
const snapshot = cache(async (): Promise<CmsSnapshot | null> => {
  if (!cmsReadable()) return null;
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([import("payload"), import("@payload-config")]);
    const payload = await getPayload({ config });
    const all = (collection: string) =>
      payload.find({ collection: collection as CollectionSlug, pagination: false, depth: 0 }).then((r) => r.docs as unknown as Doc[]);
    const [services, materials, industries, cities, regions, faqs, guides] = await Promise.all(
      ["services", "materials", "industries", "cities", "regions", "faqs", "guides"].map(all),
    );
    const globalKeys = [...PAGES.map((p) => p.slug), "certificates"] as const;
    const globalDocs = await Promise.all(
      globalKeys.map((slug) => payload.findGlobal({ slug: slug as GlobalSlug, depth: 0 }) as unknown as Promise<Doc>),
    );
    const bySlug = (docs: Doc[]) => new Map(docs.map((d) => [String(d.slug), d]));
    return {
      catalogue: {
        services: bySlug(services),
        materials: bySlug(materials),
        industries: bySlug(industries),
        cities: bySlug(cities),
        regions: bySlug(regions),
      },
      faqs,
      guides,
      globals: Object.fromEntries(globalKeys.map((k, i) => [k, globalDocs[i]])),
    };
  } catch (err) {
    console.error("[cms] could not read the CMS; using built-in content", err);
    return null;
  }
});

/* ── FAQs ──────────────────────────────────────────────────────────────── */
function faqFromDoc(d: Doc): FaqEntry | null {
  const en = (d.en ?? {}) as Doc;
  const fr = (d.fr ?? {}) as Doc;
  if (!d.key || !d.placement || !en.q || !en.a || !fr.q || !fr.a) return null;
  return {
    key: String(d.key),
    placement: String(d.placement),
    category: (d.category as FaqCategory) ?? "general",
    order: typeof d.order === "number" ? d.order : 500,
    status: d.status === "published" ? "published" : "draft",
    verification: d.verification === "verified" ? "verified" : "needs-confirmation",
    intent: (d.intent as FaqEntry["intent"]) ?? "informational",
    lastReviewed: typeof d.lastReviewed === "string" ? d.lastReviewed.slice(0, 10) : "",
    bank: typeof d.bank === "string" && d.bank ? d.bank.split(",").map((n) => Number(n.trim())).filter(Number.isFinite) : undefined,
    copy: { en: { q: String(en.q), a: String(en.a) }, fr: { q: String(fr.q), a: String(fr.a) } },
  };
}

/** Published and verified FAQs, in display order. */
export const getPublicFaqs = cache(async (): Promise<FaqEntry[]> => {
  const cms = await snapshot();
  const list = cms ? cms.faqs.map(faqFromDoc).filter((f): f is FaqEntry => f !== null) : allFaqSeed();
  return list.filter(isPublic).sort((a, b) => a.order - b.order || a.key.localeCompare(b.key));
});

export async function getFaqsFor(placement: string): Promise<FaqEntry[]> {
  return (await getPublicFaqs()).filter((f) => f.placement === placement);
}

async function faqCopy(placement: string): Promise<L<Faq[]>> {
  const list = await getFaqsFor(placement);
  return {
    en: list.map((f) => ({ ...f.copy.en, id: faqAnchor(f.key) })),
    fr: list.map((f) => ({ ...f.copy.fr, id: faqAnchor(f.key) })),
  };
}

/* ── Catalogue pages ───────────────────────────────────────────────────── */
function withCopy<E extends { copy: L<{ faqs: Faq[] }> }>(entry: E, doc: Doc | undefined, faqs: L<Faq[]>): E {
  const en = overlay(entry.copy.en, doc ? fromCms(doc.en) : undefined);
  const fr = overlay(entry.copy.fr, doc ? fromCms(doc.fr) : undefined);
  return { ...entry, copy: { en: { ...en, faqs: faqs.en }, fr: { ...fr, faqs: faqs.fr } } };
}

export async function getService(slug: string): Promise<ServiceEntry | undefined> {
  const e = getServiceEntry(slug);
  if (!e) return undefined;
  const cms = await snapshot();
  return withCopy(e, cms?.catalogue.services.get(slug), await faqCopy(`service:${slug}`));
}

export async function getMaterial(slug: string): Promise<MaterialEntry | undefined> {
  const e = getMaterialEntry(slug);
  if (!e) return undefined;
  const cms = await snapshot();
  return withCopy(e, cms?.catalogue.materials.get(slug), await faqCopy(`material:${slug}`));
}

export async function getIndustry(slug: string): Promise<IndustryEntry | undefined> {
  const e = getIndustryEntry(slug);
  if (!e) return undefined;
  const cms = await snapshot();
  return withCopy(e, cms?.catalogue.industries.get(slug), await faqCopy(`industry:${slug}`));
}

export async function getCity(slug: string): Promise<CityEntry | undefined> {
  const e = getCityEntry(slug);
  if (!e) return undefined;
  const cms = await snapshot();
  return withCopy(e, cms?.catalogue.cities.get(slug), await faqCopy(`location:${slug}`));
}

export async function getRegion(slug: string): Promise<RegionEntry | undefined> {
  const e = getRegionEntry(slug);
  if (!e) return undefined;
  const cms = await snapshot();
  return withCopy(e, cms?.catalogue.regions.get(slug), await faqCopy(`location:${slug}`));
}

/** Short summaries for the catalogue index pages. */
export async function getSummaries(kind: "services" | "materials" | "industries"): Promise<Map<string, L<string>>> {
  const cms = await snapshot();
  const entries = kind === "services" ? allServiceEntries() : kind === "materials" ? allMaterialEntries() : allIndustryEntries();
  return new Map(
    entries.map((e) => {
      const doc = cms?.catalogue[kind].get(e.slug);
      const en = overlay(e.copy.en.summary, doc ? (fromCms(doc.en) as Doc | undefined)?.summary : undefined);
      const fr = overlay(e.copy.fr.summary, doc ? (fromCms(doc.fr) as Doc | undefined)?.summary : undefined);
      return [e.slug, { en, fr }];
    }),
  );
}

/* ── Site pages ────────────────────────────────────────────────────────── */
type PageSeeds = {
  home: typeof HOME;
  about: typeof ABOUT;
  contact: typeof CONTACT;
  "collection-page": typeof COLLECTION;
  community: typeof COMMUNITY;
  "certifications-page": typeof CERT_PAGE;
  "certifications-section": typeof CERT_SECTION;
};

const PAGE_SEEDS: PageSeeds = {
  home: HOME,
  about: ABOUT,
  contact: CONTACT,
  "collection-page": COLLECTION,
  community: COMMUNITY,
  "certifications-page": CERT_PAGE,
  "certifications-section": CERT_SECTION,
};

/** FAQ placement for pages that show FAQs. */
const PAGE_FAQ_PLACEMENT: Partial<Record<PageKey, string>> = {
  home: "page:home",
  about: "page:about",
  contact: "page:contact",
  "collection-page": "page:collection",
  "certifications-page": "page:certifications",
};

export async function getPage<K extends PageKey>(key: K): Promise<PageSeeds[K]> {
  const seed = PAGE_SEEDS[key];
  const cms = await snapshot();
  const doc = cms?.globals[key];
  const merged = {
    en: overlay(seed.en, doc ? fromCms(doc.en) : undefined),
    fr: overlay(seed.fr, doc ? fromCms(doc.fr) : undefined),
  } as PageSeeds[K];
  const placement = PAGE_FAQ_PLACEMENT[key];
  if (placement && "faqs" in seed.en) {
    const faqs = await faqCopy(placement);
    return { en: { ...merged.en, faqs: faqs.en }, fr: { ...merged.fr, faqs: faqs.fr } } as PageSeeds[K];
  }
  return merged;
}

/* ── Certificates ──────────────────────────────────────────────────────── */
export async function getCertifications(): Promise<CertEntry[]> {
  const cms = await snapshot();
  const doc = cms?.globals.certificates;
  if (!doc) return CERTIFICATIONS;
  const text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
  return CERTIFICATIONS.map((c) => {
    const g = (doc[c.key] ?? {}) as Doc;
    const d = (g.details ?? {}) as Doc;
    const scopeEn = text(d.scopeEn);
    const scopeFr = text(d.scopeFr);
    const appendices = text(d.r2Appendices);
    return {
      ...c,
      details: {
        certificateNumber: text(d.certificateNumber) ?? c.details.certificateNumber,
        legalEntity: text(d.legalEntity) ?? c.details.legalEntity,
        facility: text(d.facility) ?? c.details.facility,
        issued: text(d.issued) ?? c.details.issued,
        validUntil: text(d.validUntil) ?? c.details.validUntil,
        scope: scopeEn && scopeFr ? { en: scopeEn, fr: scopeFr } : c.details.scope,
        ...(c.key === "r2v3"
          ? { r2Appendices: appendices ? appendices.split(",").map((s) => s.trim()).filter(Boolean) : (c.details.r2Appendices ?? null) }
          : {}),
      },
      copy: { en: overlay(c.copy.en, fromCms(g.en)), fr: overlay(c.copy.fr, fromCms(g.fr)) },
    };
  });
}

/* ── Guides ────────────────────────────────────────────────────────────── */
function guideFromDoc(d: Doc): GuideEntry | null {
  const en = fromCms(d.en) as Doc | undefined;
  const fr = fromCms(d.fr) as Doc | undefined;
  if (!d.slug || !d.frSlug || !en?.title || !en.body || !fr?.title || !fr.body) return null;
  const seed = GUIDES.find((g) => g.slug === d.slug);
  const lang = (x: Doc, s: GuideEntry["copy"]["en"] | undefined): GuideEntry["copy"]["en"] => ({
    title: String(x.title),
    summary: String(x.summary ?? s?.summary ?? ""),
    body: String(x.body),
    seo: overlay(s?.seo ?? { title: String(x.title), description: String(x.summary ?? "") }, x.seo),
    keywords: overlay(s?.keywords ?? { primary: "", secondary: [], intent: "informational" }, x.keywords),
  });
  return {
    slug: String(d.slug),
    frSlug: String(d.frSlug),
    status: d.status === "published" ? "published" : "draft",
    verification: d.verification === "verified" ? "verified" : "needs-confirmation",
    publishedOn: typeof d.publishedOn === "string" ? d.publishedOn.slice(0, 10) : (seed?.publishedOn ?? ""),
    lastReviewed: typeof d.lastReviewed === "string" ? d.lastReviewed.slice(0, 10) : (seed?.lastReviewed ?? ""),
    category: (d.category as FaqCategory) ?? seed?.category ?? "general",
    related: Array.isArray(fromCms(d.related)) ? (fromCms(d.related) as string[]) : (seed?.related ?? []),
    copy: { en: lang(en, seed?.copy.en), fr: lang(fr, seed?.copy.fr) },
  };
}

/** Published and verified guides, newest first. */
export const getGuides = cache(async (): Promise<GuideEntry[]> => {
  const cms = await snapshot();
  const list = cms ? cms.guides.map(guideFromDoc).filter((g): g is GuideEntry => g !== null) : GUIDES;
  return list
    .filter((g) => g.status === "published" && g.verification === "verified")
    .sort((a, b) => b.publishedOn.localeCompare(a.publishedOn) || a.slug.localeCompare(b.slug));
});

export async function getGuide(slug: string): Promise<GuideEntry | undefined> {
  return (await getGuides()).find((g) => g.slug === slug);
}

export async function getGuideByFrSlug(frSlug: string): Promise<GuideEntry | undefined> {
  return (await getGuides()).find((g) => g.frSlug === frSlug || g.slug === frSlug);
}
