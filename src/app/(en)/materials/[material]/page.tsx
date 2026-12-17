import type { Metadata } from "next";
import { MaterialContent } from "@/views/MaterialView";
import { materialMeta, sectionParams, canonicalSlug } from "@/lib/pageMeta";

export const dynamicParams = false;
export const revalidate = 600;

type Params = { params: Promise<{ material: string }> };

export function generateStaticParams() {
  return sectionParams("materials", "en", "material");
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { material } = await params;
  return materialMeta("en", material);
}

export default async function Page({ params }: Params) {
  const { material } = await params;
  return <MaterialContent locale="en" slug={canonicalSlug("materials", "en", material)} />;
}
