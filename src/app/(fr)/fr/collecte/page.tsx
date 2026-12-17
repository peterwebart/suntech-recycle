import type { Metadata } from "next";
import { sitePageMeta } from "@/lib/pageMeta";
import { CollectionContent } from "@/views/CollectionView";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return sitePageMeta("collection-page", "fr", "/collection");
}

export default function Page() {
  return <CollectionContent locale="fr" />;
}
