import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { NotFoundContent } from "@/views/UtilityViews";

export const metadata: Metadata = {
  title: getDictionary("fr").notFound.title,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundContent locale="fr" />;
}
