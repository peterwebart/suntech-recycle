import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { GuidesIndexContent, GUIDES_INDEX } from "@/views/GuideViews";

export const revalidate = 600;

export const metadata: Metadata = buildMetadata({
  title: GUIDES_INDEX.fr.seo.title,
  description: GUIDES_INDEX.fr.seo.description,
  path: "/guides",
  locale: "fr",
});

export default function Page() {
  return <GuidesIndexContent locale="fr" />;
}
