import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { FAQ_INDEX } from "@/content/faqs/meta";
import { FaqIndexContent } from "@/views/FaqViews";

export const revalidate = 600;

export const metadata: Metadata = buildMetadata({
  title: FAQ_INDEX.en.seo.title,
  description: FAQ_INDEX.en.seo.description,
  path: "/faqs",
  locale: "en",
});

export default function Page() {
  return <FaqIndexContent locale="en" />;
}
