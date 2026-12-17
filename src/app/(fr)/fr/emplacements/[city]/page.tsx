import type { Metadata } from "next";
import { LocationContent } from "@/views/LocationView";
import { locationMeta, sectionParams, canonicalSlug } from "@/lib/pageMeta";

export const dynamicParams = false;
export const revalidate = 600;

type Params = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return sectionParams("locations", "fr", "city");
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  return locationMeta("fr", city);
}

export default async function Page({ params }: Params) {
  const { city } = await params;
  return <LocationContent locale="fr" slug={canonicalSlug("locations", "fr", city)} />;
}
