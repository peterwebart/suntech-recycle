import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { ServicesIndexContent } from "@/views/CatalogueIndexViews";

export const revalidate = 600;

const t = getDictionary("en").servicesIndex;

export const metadata: Metadata = buildMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: "/services",
  locale: "en",
});

export default function Page() {
  return <ServicesIndexContent locale="en" />;
}
