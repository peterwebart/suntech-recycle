import type { Metadata } from "next";
import { sitePageMeta } from "@/lib/pageMeta";
import { CertificationsContent } from "@/views/CertificationsView";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return sitePageMeta("certifications-page", "fr", "/certifications");
}

export default function Page() {
  return <CertificationsContent locale="fr" />;
}
