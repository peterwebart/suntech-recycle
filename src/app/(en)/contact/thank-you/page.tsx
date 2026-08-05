import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { ThankYouContent } from "@/views/ThankYouView";

const t = getDictionary("en");
export const metadata: Metadata = buildMetadata({
  title: t.contactThankYou.metaTitle,
  description: t.contactThankYou.metaDescription,
  path: "/contact/thank-you",
  locale: "en",
  index: false,
});

export default function ContactThankYouPage() {
  return <ThankYouContent locale="en" kind="contact" />;
}
