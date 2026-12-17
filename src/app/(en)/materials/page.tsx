import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { MaterialsIndexContent } from "@/views/CatalogueIndexViews";

export const revalidate = 600;

const t = getDictionary("en").materialsIndex;

export const metadata: Metadata = buildMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: "/materials",
  locale: "en",
});

export default function Page() {
  return <MaterialsIndexContent locale="en" />;
}
