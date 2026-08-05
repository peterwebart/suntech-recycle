import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { ThankYouContent } from "@/views/ThankYouView";

const t = getDictionary("fr");
export const metadata: Metadata = buildMetadata({
  title: t.contactThankYou.metaTitle,
  description: t.contactThankYou.metaDescription,
  path: "/contact/thank-you",
  locale: "fr",
  index: false,
});

export default function ContactThankYouPageFr() {
  return <ThankYouContent locale="fr" kind="contact" />;
}
