import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GuidesIndexContent, GUIDES_INDEX } from "@/views/GuideViews";

export const revalidate = 600;

export const metadata: Metadata = buildMetadata({
  title: GUIDES_INDEX.en.seo.title,
  description: GUIDES_INDEX.en.seo.description,
  path: "/guides",
  locale: "en",
});

export default function Page() {
  return <GuidesIndexContent locale="en" />;
}
