import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { sitePaths } from "@/lib/sitePaths";
import { getGuides } from "@/content/source";
import { locales, lp } from "@/i18n/config";

export const revalidate = 3600;

/**
 * Every published, indexable page in both languages, each entry carrying
 * hreflang alternates. Drafts, thank-you pages, the admin and API routes are
 * excluded.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const guides = await getGuides();
  return sitePaths(guides.map((g) => g.slug)).flatMap(([path, priority]) =>
    locales.map((loc) => ({
      url: absoluteUrl(lp(loc, path)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          "en-CA": absoluteUrl(lp("en", path)),
          "fr-CA": absoluteUrl(lp("fr", path)),
          "x-default": absoluteUrl(lp("en", path)),
        },
      },
    })),
  );
}
