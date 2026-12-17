import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { FAQ_INDEX } from "@/content/faqs/meta";
import { FaqIndexContent } from "@/views/FaqViews";

export const revalidate = 600;

export const metadata: Metadata = buildMetadata({
  title: FAQ_INDEX.fr.seo.title,
  description: FAQ_INDEX.fr.seo.description,
  path: "/faqs",
  locale: "fr",
});

export default function Page() {
  return <FaqIndexContent locale="fr" />;
}
