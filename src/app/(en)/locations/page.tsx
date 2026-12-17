import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { LocationsIndexContent } from "@/views/LocationsIndexView";

export const revalidate = 600;

const t = getDictionary("en").locationsIndex;

export const metadata: Metadata = buildMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: "/locations",
  locale: "en",
});

export default function Page() {
  return <LocationsIndexContent locale="en" />;
}
