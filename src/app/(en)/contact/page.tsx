import type { Metadata } from "next";
import { sitePageMeta } from "@/lib/pageMeta";
import { ContactContent } from "@/views/ContactView";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return sitePageMeta("contact", "en", "/contact");
}

export default function Page() {
  return <ContactContent locale="en" />;
}
