/**
 * Content model.
 *
 * These shapes are deliberately CMS-shaped: each top-level type maps to one
 * Payload collection (services, materials, industries, locations,
 * testimonials, media, impact records) if a database is provisioned later.
 * Every localized field is required in BOTH English and French so a French
 * page can never fall back to English copy.
 */
import type { Locale } from "@/i18n/config";

export type L<T> = { en: T; fr: T };
export type Status = "published" | "draft";

/** `a` may contain links written as [anchor text](/english-path). `id` is the anchor on the page. */
export type Faq = { q: string; a: string; id?: string };
export type Seo = { title: string; description: string };
export type Titled = { title: string; body: string };

/** Keyword map entry (internal; documents search intent for each page). */
export type KeywordPlan = {
  primary: string;
  secondary: string[];
  intent: "commercial" | "transactional" | "informational" | "local";
};

export type CertKey = "r2v3" | "iso14001" | "iso45001";

/* ── Services ─────────────────────────────────────────────────────────── */
export type ServiceCopy = {
  h1: string;
  summary: string;
  intro: string[];
  audience: string[];
  equipmentTitle: string;
  equipment: string[];
  process: Titled[];
  benefits: Titled[];
  availability: string;
  faqs: Faq[];
  seo: Seo;
  keywords: KeywordPlan;
  imageAlt?: string;
};
export type ServiceEntry = {
  slug: string;
  image?: string;
  certifications: CertKey[];
  relatedServices: string[];
  relatedMaterials: string[];
  relatedIndustries: string[];
  copy: L<ServiceCopy>;
};

/* ── Materials (electronic scrap purchasing) ───────────────────────────── */
export type MaterialCopy = {
  h1: string;
  summary: string;
  intro: string[];
  types: string[];
  condition: string;
  preparation: string[];
  suppliers: string[];
  valuation: string;
  logistics: string;
  faqs: Faq[];
  seo: Seo;
  keywords: KeywordPlan;
  ctaPrimary: string;
  /** Present when the material needs business confirmation before publishing. */
  confirmationNote?: string;
};
export type MaterialEntry = {
  slug: string;
  relatedMaterials: string[];
  relatedServices: string[];
  copy: L<MaterialCopy>;
};

/* ── Industries ───────────────────────────────────────────────────────── */
export type IndustryCopy = {
  h1: string;
  summary: string;
  intro: string[];
  challenges: Titled[];
  equipment: string[];
  approach: Titled[];
  faqs: Faq[];
  seo: Seo;
  keywords: KeywordPlan;
};
export type IndustryEntry = {
  slug: string;
  relatedServices: string[];
  relatedMaterials: string[];
  copy: L<IndustryCopy>;
};

/* ── Locations ────────────────────────────────────────────────────────── */
export type ProvinceCode = "QC" | "ON" | "AB" | "SK" | "BC";
/**
 * local    – Greater Montréal: collection from the Longueuil facility.
 * regional – rest of Québec: scheduled from Longueuil.
 * national – other provinces: coordinated from Longueuil (freight or shipping).
 */
export type ServiceTier = "local" | "regional" | "national";

export type CityCopy = {
  h1: string;
  intro: string[];
  context: Titled;
  faqs: Faq[];
  seo: Seo;
  keywords: KeywordPlan;
};
export type CityEntry = {
  slug: string;
  province: ProvinceCode;
  tier: ServiceTier;
  lat: number;
  lng: number;
  /** Slugs of nearby city pages (linked). */
  nearby: string[];
  /** Nearby communities without their own page (plain text). */
  communities: string[];
  copy: L<CityCopy>;
};

export type RegionCopy = {
  h1: string;
  intro: string[];
  program: Titled;
  serviceModel: string;
  faqs: Faq[];
  seo: Seo;
  keywords: KeywordPlan;
};
export type RegionEntry = {
  slug: string;
  kind: "country" | "province";
  province?: ProvinceCode;
  lat: number;
  lng: number;
  zoom: number;
  copy: L<RegionCopy>;
};

/* ── Testimonials (empty until authorised) ────────────────────────────── */
export type Testimonial = {
  id: string;
  status: Status;
  /** Written permission on file (who approved, when). Required to publish. */
  authorization: { approvedBy: string; approvedOn: string } | null;
  name: string;
  organization: string;
  quote: L<string>;
  date: string;
  logo?: { src: string; width: number; height: number; approved: boolean };
  sourceUrl?: string;
};

/* ── Media library (genuine Suntech photography only) ─────────────────── */
export type MediaItem = {
  key: string;
  src: string;
  width: number;
  height: number;
  status: Status;
  /** Identifiable people appear; publishing requires their consent on file. */
  identifiablePeople: boolean;
  alt: L<string>;
  caption: L<string>;
  topics: string[];
};

export type ContentLocale = Locale;

/* ── FAQs (one collection; placed on the page that answers them) ──────── */
export type FaqCategory =
  | "general"
  | "selling"
  | "boards"
  | "memory"
  | "processors"
  | "servers"
  | "networking"
  | "drives"
  | "cables"
  | "collection"
  | "certifications"
  | "quebec"
  | "canada";

/** verified = may be published; needs-confirmation = drafted, never shown. */
export type FaqVerification = "verified" | "needs-confirmation";

export type FaqEntry = {
  /** Stable unique id, also used for the anchor on the page (#faq-…). */
  key: string;
  /** Question-bank numbers (1–162) this FAQ answers, for the inventory. */
  bank?: number[];
  /** Page that answers it: hub:<slug>, service:<slug>, material:<slug>, industry:<slug>, location:<slug> or page:<name>. */
  placement: string;
  category: FaqCategory;
  order: number;
  status: Status;
  verification: FaqVerification;
  intent: KeywordPlan["intent"];
  lastReviewed: string;
  related?: string[];
  /** Internal note for editors; never rendered. */
  notes?: string;
  keywords?: L<{ primary: string; secondary: string[] }>;
  /** Answers may contain links written as [anchor text](/english-path). */
  copy: L<Faq>;
};

/* ── Guides ───────────────────────────────────────────────────────────── */
export type GuideEntry = {
  slug: string;
  frSlug: string;
  status: Status;
  verification: FaqVerification;
  publishedOn: string;
  lastReviewed: string;
  category: FaqCategory;
  related: string[];
  copy: L<{
    title: string;
    summary: string;
    /** Markdown subset: ## and ### headings, paragraphs, - and 1. lists, [links](/path), **bold**. */
    body: string;
    seo: Seo;
    keywords: KeywordPlan;
  }>;
};
