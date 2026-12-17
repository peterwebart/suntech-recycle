import type { Metadata } from "next";
import { sitePageMeta } from "@/lib/pageMeta";
import { CommunityContent } from "@/views/CommunityView";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return sitePageMeta("community", "en", "/community-impact");
}

export default function Page() {
  return <CommunityContent locale="en" />;
}
