import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { IndustriesIndexContent } from "@/views/CatalogueIndexViews";

export const revalidate = 600;

const t = getDictionary("fr").industriesIndex;

export const metadata: Metadata = buildMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: "/industries",
  locale: "fr",
});

export default function Page() {
  return <IndustriesIndexContent locale="fr" />;
}
