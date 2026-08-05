import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getService, serviceSlugs } from "@/data/services";
import { ServiceDetailContent } from "@/views/ServiceDetailView";
import { frSubSlugs, enSubSlug } from "@/i18n/config";

type Params = { params: Promise<{ service: string }> };

/** French routes are generated with translated slugs. */
export function generateStaticParams() {
  return frSubSlugs("services", serviceSlugs).map((service) => ({ service }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { service } = await params;
  const s = getService("fr", enSubSlug("services", service));
  if (!s) return {};
  return buildMetadata({
    title: s.seo.title,
    description: s.seo.description,
    path: `/services/${s.slug}`,
    locale: "fr",
    image: `/images/${s.image}.jpg`,
  });
}

export default async function Page({ params }: Params) {
  const { service } = await params;
  // Views work in canonical English slugs; translate the URL slug back.
  return <ServiceDetailContent locale="fr" service={enSubSlug("services", service)} />;
}
