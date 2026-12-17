import type { Metadata } from "next";
import { ServiceContent } from "@/views/ServiceView";
import { serviceMeta, sectionParams, canonicalSlug } from "@/lib/pageMeta";

export const dynamicParams = false;
export const revalidate = 600;

type Params = { params: Promise<{ service: string }> };

export function generateStaticParams() {
  return sectionParams("services", "fr", "service");
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { service } = await params;
  return serviceMeta("fr", service);
}

export default async function Page({ params }: Params) {
  const { service } = await params;
  return <ServiceContent locale="fr" slug={canonicalSlug("services", "fr", service)} />;
}
