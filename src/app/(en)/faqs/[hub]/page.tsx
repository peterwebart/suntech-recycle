import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { FAQ_HUBS, getFaqHub } from "@/content/faqs/meta";
import { FaqHubContent } from "@/views/FaqViews";

export const dynamicParams = false;
export const revalidate = 600;

type Params = { params: Promise<{ hub: string }> };

const canonical = (urlSlug: string) => FAQ_HUBS.find((h) => (("en" as string) === "fr" ? h.frSlug : h.slug) === urlSlug)?.slug ?? urlSlug;

export function generateStaticParams() {
  return FAQ_HUBS.map((h) => ({ hub: ("en" as string) === "fr" ? h.frSlug : h.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { hub } = await params;
  const h = getFaqHub(canonical(hub));
  if (!h) return {};
  return buildMetadata({ title: h.copy.en.seo.title, description: h.copy.en.seo.description, path: `/faqs/${h.slug}`, locale: "en" });
}

export default async function Page({ params }: Params) {
  const { hub } = await params;
  return <FaqHubContent locale="en" slug={canonical(hub)} />;
}
