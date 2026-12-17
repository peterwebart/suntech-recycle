import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GUIDES } from "@/content/guides";
import { getGuide } from "@/content/source";
import { GuideContent } from "@/views/GuideViews";

// Guides added in the CMS after the build are rendered on first request.
export const dynamicParams = true;
export const revalidate = 600;

type Params = { params: Promise<{ guide: string }> };

export function generateStaticParams() {
  return GUIDES.filter((g) => g.status === "published" && g.verification === "verified").map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { guide } = await params;
  const g = await getGuide(guide);
  if (!g) return {};
  return buildMetadata({ title: g.copy.en.seo.title, description: g.copy.en.seo.description, path: `/guides/${g.slug}`, locale: "en" });
}

export default async function Page({ params }: Params) {
  const { guide } = await params;
  return <GuideContent locale="en" guide={await getGuide(guide)} />;
}
