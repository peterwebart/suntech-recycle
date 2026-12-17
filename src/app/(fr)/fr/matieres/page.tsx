import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { MaterialsIndexContent } from "@/views/CatalogueIndexViews";

export const revalidate = 600;

const t = getDictionary("fr").materialsIndex;

export const metadata: Metadata = buildMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: "/materials",
  locale: "fr",
});

export default function Page() {
  return <MaterialsIndexContent locale="fr" />;
}
