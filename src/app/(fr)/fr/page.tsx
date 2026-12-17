import type { Metadata } from "next";
import { sitePageMeta } from "@/lib/pageMeta";
import { HomeContent } from "@/views/HomeView";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return sitePageMeta("home", "fr", "/");
}

export default function Page() {
  return <HomeContent locale="fr" />;
}
