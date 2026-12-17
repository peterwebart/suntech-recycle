import type { Metadata } from "next";
import { IndustryContent } from "@/views/IndustryView";
import { industryMeta, sectionParams, canonicalSlug } from "@/lib/pageMeta";

export const dynamicParams = false;
export const revalidate = 600;

type Params = { params: Promise<{ industry: string }> };

export function generateStaticParams() {
  return sectionParams("industries", "fr", "industry");
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { industry } = await params;
  return industryMeta("fr", industry);
}

export default async function Page({ params }: Params) {
  const { industry } = await params;
  return <IndustryContent locale="fr" slug={canonicalSlug("industries", "fr", industry)} />;
}
