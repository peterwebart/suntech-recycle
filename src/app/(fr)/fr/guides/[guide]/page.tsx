import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GUIDES } from "@/content/guides";
import { getGuideByFrSlug } from "@/content/source";
import { GuideContent } from "@/views/GuideViews";

// Guides added in the CMS after the build are rendered on first request.
export const dynamicParams = true;
export const revalidate = 600;

type Params = { params: Promise<{ guide: string }> };

export function generateStaticParams() {
  return GUIDES.filter((g) => g.status === "published" && g.verification === "verified").map((g) => ({ guide: g.frSlug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { guide } = await params;
  const g = await getGuideByFrSlug(guide);
  if (!g) return {};
  return buildMetadata({ title: g.copy.fr.seo.title, description: g.copy.fr.seo.description, path: `/guides/${g.slug}`, locale: "fr" });
}

export default async function Page({ params }: Params) {
  const { guide } = await params;
  return <GuideContent locale="fr" guide={await getGuideByFrSlug(guide)} />;
}
