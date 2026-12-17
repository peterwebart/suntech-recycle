/**
 * Every indexable page as an English (canonical) path with its sitemap
 * priority. Used by the sitemap and by CMS revalidation.
 */
import {
  publishedServiceSlugs,
  publishedMaterialSlugs,
  publishedIndustrySlugs,
  publishedLocationSlugs,
} from "@/content";
import { HEADLINE_MARKETS, FAQ_HUBS_REG, GUIDES_REG, published } from "@/content/registry";

export function sitePaths(extraGuideSlugs: string[] = []): [string, number][] {
  const headline = new Set<string>(HEADLINE_MARKETS);
  const guideSlugs = [...new Set([...published(GUIDES_REG).map((g) => g.slug), ...extraGuideSlugs])];
  return [
    ["/", 1],
    ["/services", 0.9],
    ["/materials", 0.9],
    ["/collection", 0.9],
    ["/faqs", 0.8],
    ["/certifications", 0.8],
    ["/industries", 0.7],
    ["/locations", 0.7],
    ["/guides", 0.6],
    ["/about", 0.6],
    ["/contact", 0.6],
    ["/community-impact", 0.4],
    ...publishedServiceSlugs().map((s): [string, number] => [`/services/${s}`, 0.8]),
    ...publishedMaterialSlugs().map((s): [string, number] => [`/materials/${s}`, 0.7]),
    ...publishedIndustrySlugs().map((s): [string, number] => [`/industries/${s}`, 0.6]),
    ...publishedLocationSlugs().map((s): [string, number] => [`/locations/${s}`, headline.has(s) ? 0.7 : 0.5]),
    ...published(FAQ_HUBS_REG).map((h): [string, number] => [`/faqs/${h.slug}`, 0.7]),
    ...guideSlugs.map((s): [string, number] => [`/guides/${s}`, 0.5]),
  ];
}
