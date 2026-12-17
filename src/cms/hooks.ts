/**
 * After an edit in the admin, refresh the cached pages so the change is live
 * on the next visit instead of after the regular revalidation interval.
 */
import { revalidatePath } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook, PayloadRequest } from "payload";
import { sitePaths } from "@/lib/sitePaths";
import { locales, lp } from "@/i18n/config";

function refreshSite(req: PayloadRequest, context: Record<string, unknown> | undefined) {
  if (context?.seeding) return;
  try {
    revalidatePath("/", "layout");
    for (const [path] of sitePaths()) {
      for (const locale of locales) revalidatePath(lp(locale, path));
    }
    revalidatePath("/llms.txt");
    revalidatePath("/sitemap.xml");
  } catch (err) {
    // Outside a Next.js request (e.g. a CLI script) there is nothing to revalidate.
    req.payload.logger.warn(`[cms] page refresh skipped: ${(err as Error).message}`);
  }
}

export const refreshAfterChange: CollectionAfterChangeHook = ({ doc, req, context }) => {
  refreshSite(req, context);
  return doc;
};

export const refreshAfterDelete: CollectionAfterDeleteHook = ({ doc, req, context }) => {
  refreshSite(req, context);
  return doc;
};

export const refreshAfterGlobalChange: GlobalAfterChangeHook = ({ doc, req, context }) => {
  refreshSite(req, context);
  return doc;
};
