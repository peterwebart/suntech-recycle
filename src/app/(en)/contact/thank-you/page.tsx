import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { ThankYouContent } from "@/views/UtilityViews";

const t = getDictionary("en").contactThankYou;

export const metadata: Metadata = buildMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: "/contact/thank-you",
  locale: "en",
  index: false,
});

export default function Page() {
  return <ThankYouContent locale="en" kind="contact" />;
}
