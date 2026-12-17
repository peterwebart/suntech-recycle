import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { NotFoundContent } from "@/views/UtilityViews";

export const metadata: Metadata = {
  title: getDictionary("en").notFound.title,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundContent locale="en" />;
}
