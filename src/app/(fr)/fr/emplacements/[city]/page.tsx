import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getLocation, locationSlugs } from "@/data/locations";
import { LocationDetailContent } from "@/views/LocationDetailView";
import { frSubSlugs, enSubSlug } from "@/i18n/config";

type Params = { params: Promise<{ city: string }> };

/** French routes are generated with translated slugs (place names pass through). */
export function generateStaticParams() {
  return frSubSlugs("locations", locationSlugs).map((city) => ({ city }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  const loc = getLocation("fr", enSubSlug("locations", city));
  if (!loc) return {};
  return buildMetadata({
    title: loc.seo.title,
    description: loc.seo.description,
    path: `/locations/${loc.slug}`,
    locale: "fr",
  });
}

export default async function Page({ params }: Params) {
  const { city } = await params;
  return <LocationDetailContent locale="fr" city={enSubSlug("locations", city)} />;
}
