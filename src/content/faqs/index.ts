/**
 * FAQ seed: every FAQ on the site, as one list.
 *
 * Sources:
 *   1. FAQs written on each service, material, industry, location and company
 *      page (kept next to that page's copy, keyed `<placement>:<n>`);
 *   2. the question-bank answers in ./bank-*.ts (keyed `bank-<n>`), placed on
 *      the FAQ hub pages or on the page whose subject they answer.
 *
 * The CMS is seeded from this list. Without a database the site reads it
 * directly. Only status "published" AND verification "verified" is shown.
 */
import type { FaqCategory, FaqEntry, KeywordPlan, L, Faq } from "@/content/types";
import { allServiceEntries, allMaterialEntries, allIndustryEntries, allCityEntries, allRegionEntries } from "@/content";
import { HOME } from "@/content/pages/home";
import { ABOUT, CONTACT, COLLECTION } from "@/content/pages/company";
import { CERT_PAGE } from "@/content/certifications";
import { BANK_GENERAL } from "./bank-general";
import { BANK_SELLING } from "./bank-selling";
import { BANK_MATERIALS } from "./bank-materials";
import { BANK_SERVICES } from "./bank-services";
import { BANK_DATA } from "./bank-data";
import { BANK_CERTIFICATIONS } from "./bank-certifications";
import { BANK_QUEBEC } from "./bank-quebec";
import { BANK_COVERAGE } from "./coverage";
import { CATEGORY_INTENT, FAQ_REVIEWED_ON } from "./define";

export { FAQ_REVIEWED_ON };

const SERVICE_CATEGORY: Record<string, FaqCategory> = {
  "electronics-recycling": "general",
  "computer-recycling": "general",
  "laptop-recycling": "general",
  "server-recycling": "servers",
  "networking-equipment-recycling": "networking",
  "it-equipment-disposal": "collection",
  "secure-data-destruction": "drives",
  "hard-drive-shredding": "drives",
  itad: "collection",
  "data-center-decommissioning": "servers",
  "commercial-electronics-collection": "collection",
  "bulk-electronic-scrap-collection": "selling",
  "electronic-scrap-buying": "selling",
  "material-recovery": "general",
};

const MATERIAL_CATEGORY: Record<string, FaqCategory> = {
  "scrap-motherboards": "boards",
  "computer-circuit-boards": "boards",
  "expansion-cards": "boards",
  "laptop-electronic-scrap": "boards",
  "scrap-ram": "memory",
  "scrap-cpus": "processors",
  "server-scrap": "servers",
  "networking-equipment-scrap": "networking",
  "telecom-electronic-scrap": "networking",
  "hard-drive-ssd-scrap": "drives",
  "computer-power-supplies": "cables",
  "computer-cables": "cables",
  "other-electronic-scrap": "cables",
};

function fromPage(
  placement: string,
  category: FaqCategory,
  faqs: L<Faq[]>,
  keywords?: L<KeywordPlan>,
): FaqEntry[] {
  if (faqs.en.length !== faqs.fr.length) {
    throw new Error(`[faqs] ${placement}: ${faqs.en.length} English vs ${faqs.fr.length} French FAQs`);
  }
  return faqs.en.map((en, i) => ({
    key: `${placement}:${i + 1}`,
    placement,
    category,
    order: (i + 1) * 10,
    status: "published",
    verification: "verified",
    intent: CATEGORY_INTENT[category],
    bank: PAGE_BANK[`${placement}:${i + 1}`],
    lastReviewed: FAQ_REVIEWED_ON,
    keywords: keywords
      ? {
          en: { primary: keywords.en.primary, secondary: keywords.en.secondary },
          fr: { primary: keywords.fr.primary, secondary: keywords.fr.secondary },
        }
      : undefined,
    copy: { en, fr: faqs.fr[i] },
  }));
}

const split = <T extends { faqs: Faq[]; keywords?: KeywordPlan }>(copy: L<T>) => ({
  faqs: { en: copy.en.faqs, fr: copy.fr.faqs },
  keywords: copy.en.keywords && copy.fr.keywords ? { en: copy.en.keywords, fr: copy.fr.keywords } : undefined,
});

function pageFaqs(): FaqEntry[] {
  const out: FaqEntry[] = [];
  for (const s of allServiceEntries()) {
    const { faqs, keywords } = split(s.copy);
    out.push(...fromPage(`service:${s.slug}`, SERVICE_CATEGORY[s.slug] ?? "general", faqs, keywords));
  }
  for (const m of allMaterialEntries()) {
    const { faqs, keywords } = split(m.copy);
    out.push(...fromPage(`material:${m.slug}`, MATERIAL_CATEGORY[m.slug] ?? "cables", faqs, keywords));
  }
  for (const i of allIndustryEntries()) {
    const { faqs, keywords } = split(i.copy);
    out.push(...fromPage(`industry:${i.slug}`, "collection", faqs, keywords));
  }
  for (const c of allCityEntries()) {
    const { faqs, keywords } = split(c.copy);
    out.push(...fromPage(`location:${c.slug}`, c.province === "QC" ? "quebec" : "canada", faqs, keywords));
  }
  for (const r of allRegionEntries()) {
    const { faqs, keywords } = split(r.copy);
    const cat: FaqCategory = r.province === "QC" ? "quebec" : "canada";
    out.push(...fromPage(`location:${r.slug}`, cat, faqs, keywords));
  }
  out.push(...fromPage("page:home", "general", { en: HOME.en.faqs, fr: HOME.fr.faqs }));
  out.push(...fromPage("page:about", "general", { en: ABOUT.en.faqs, fr: ABOUT.fr.faqs }));
  out.push(...fromPage("page:contact", "collection", { en: CONTACT.en.faqs, fr: CONTACT.fr.faqs }));
  out.push(...fromPage("page:collection", "collection", { en: COLLECTION.en.faqs, fr: COLLECTION.fr.faqs }));
  out.push(...fromPage("page:certifications", "certifications", { en: CERT_PAGE.en.faqs, fr: CERT_PAGE.fr.faqs }));
  return out;
}

const BANK: FaqEntry[] = [
  ...BANK_GENERAL,
  ...BANK_SELLING,
  ...BANK_MATERIALS,
  ...BANK_SERVICES,
  ...BANK_DATA,
  ...BANK_CERTIFICATIONS,
  ...BANK_QUEBEC,
];

/** Bank numbers answered by FAQs written on pages (inverse of BANK_COVERAGE). */
const PAGE_BANK: Record<string, number[]> = {};
for (const [n, key] of Object.entries(BANK_COVERAGE)) {
  if (key.startsWith("bank-")) continue;
  (PAGE_BANK[key] ??= []).push(Number(n));
}

let cached: FaqEntry[] | null = null;

/** Every FAQ, published or not (the CMS seed and internal reports use this). */
export function allFaqSeed(): FaqEntry[] {
  if (cached) return cached;
  const list = [...pageFaqs(), ...BANK];
  const keys = new Set<string>();
  for (const f of list) {
    if (keys.has(f.key)) throw new Error(`[faqs] duplicate key ${f.key}`);
    keys.add(f.key);
    if (!f.copy.en.q || !f.copy.fr.q || !f.copy.en.a || !f.copy.fr.a) throw new Error(`[faqs] ${f.key} is missing a language`);
  }
  cached = list;
  return list;
}

export const isPublic = (f: FaqEntry) => f.status === "published" && f.verification === "verified";
