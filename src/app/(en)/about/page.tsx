import type { Metadata } from "next";
import { sitePageMeta } from "@/lib/pageMeta";
import { AboutContent } from "@/views/AboutView";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return sitePageMeta("about", "en", "/about");
}

export default function Page() {
  return <AboutContent locale="en" />;
}
