/**
 * Static params and metadata for the catalogue routes, shared by the English
 * and French route files so both locales stay identical in behaviour.
 */
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getMedia } from "@/content/media";
import {
  publishedServiceSlugs,
  publishedMaterialSlugs,
  publishedIndustrySlugs,
  publishedLocationSlugs,
} from "@/content";
import { frSubSlug, enSubSlug, type Locale } from "@/i18n/config";
import { getService, getMaterial, getIndustry, getCity, getRegion, getPage } from "@/content/source";
import type { PageKey } from "@/cms/content";

type Section = "services" | "materials" | "industries" | "locations";

const SLUGS: Record<Section, () => string[]> = {
  services: publishedServiceSlugs,
  materials: publishedMaterialSlugs,
  industries: publishedIndustrySlugs,
  locations: publishedLocationSlugs,
};

/** URL slugs for a section in the given locale (French slugs are translated). */
export function sectionParams<K extends string>(section: Section, locale: Locale, key: K): Record<K, string>[] {
  return SLUGS[section]().map((s) => ({ [key]: locale === "fr" ? frSubSlug(section, s) : s }) as Record<K, string>);
}

/** Canonical English slug from a URL slug. */
export const canonicalSlug = (section: Section, locale: Locale, urlSlug: string) =>
  locale === "fr" ? enSubSlug(section, urlSlug) : urlSlug;

export async function serviceMeta(locale: Locale, urlSlug: string): Promise<Metadata> {
  const slug = canonicalSlug("services", locale, urlSlug);
  const e = await getService(slug);
  if (!e) return {};
  const m = e.image ? getMedia(e.image) : undefined;
  return buildMetadata({
    title: e.copy[locale].seo.title,
    description: e.copy[locale].seo.description,
    path: `/services/${slug}`,
    locale,
    ...(m ? { image: { src: m.src, width: m.width, height: m.height } } : {}),
  });
}

export async function materialMeta(locale: Locale, urlSlug: string): Promise<Metadata> {
  const slug = canonicalSlug("materials", locale, urlSlug);
  const e = await getMaterial(slug);
  if (!e) return {};
  return buildMetadata({
    title: e.copy[locale].seo.title,
    description: e.copy[locale].seo.description,
    path: `/materials/${slug}`,
    locale,
  });
}

export async function industryMeta(locale: Locale, urlSlug: string): Promise<Metadata> {
  const slug = canonicalSlug("industries", locale, urlSlug);
  const e = await getIndustry(slug);
  if (!e) return {};
  return buildMetadata({
    title: e.copy[locale].seo.title,
    description: e.copy[locale].seo.description,
    path: `/industries/${slug}`,
    locale,
  });
}

export async function locationMeta(locale: Locale, urlSlug: string): Promise<Metadata> {
  const slug = canonicalSlug("locations", locale, urlSlug);
  const e = (await getCity(slug)) ?? (await getRegion(slug));
  if (!e) return {};
  return buildMetadata({
    title: e.copy[locale].seo.title,
    description: e.copy[locale].seo.description,
    path: `/locations/${slug}`,
    locale,
  });
}

/** Metadata for the site pages managed as CMS globals. */
export async function sitePageMeta(key: PageKey, locale: Locale, path: string): Promise<Metadata> {
  const page = await getPage(key);
  const c = page[locale] as { seo?: { title: string; description: string }; metaTitle?: string; metaDescription?: string };
  return buildMetadata({
    title: c.seo?.title ?? c.metaTitle ?? "",
    description: c.seo?.description ?? c.metaDescription ?? "",
    path,
    locale,
  });
}
