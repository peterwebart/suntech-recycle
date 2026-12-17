/**
 * Helper for question-bank FAQs (master question bank, questions 1–162).
 *
 * An entry passed `confirm` is a drafted answer that needs a business
 * decision or a missing operational fact. It is stored as a draft with
 * verification "needs-confirmation" and is never shown on the site until
 * someone at Suntech confirms it in the admin.
 */
import type { FaqCategory, FaqEntry, KeywordPlan } from "@/content/types";

export const FAQ_REVIEWED_ON = "2026-12-17";

export const CATEGORY_INTENT: Record<FaqCategory, KeywordPlan["intent"]> = {
  general: "informational",
  selling: "transactional",
  boards: "transactional",
  memory: "transactional",
  processors: "transactional",
  servers: "commercial",
  networking: "transactional",
  drives: "informational",
  cables: "transactional",
  collection: "commercial",
  certifications: "informational",
  quebec: "local",
  canada: "local",
};

type QA = readonly [q: string, a: string];

type Options = {
  intent?: KeywordPlan["intent"];
  /** What Suntech must confirm before this answer can be published. */
  confirm?: string;
  related?: string[];
  /** Primary keyword first, then secondary keywords. */
  kw?: { en: readonly string[]; fr: readonly string[] };
};

export function bank(
  numbers: number | number[],
  placement: string,
  category: FaqCategory,
  en: QA,
  fr: QA,
  o: Options = {},
): FaqEntry {
  const list = Array.isArray(numbers) ? numbers : [numbers];
  const first = list[0];
  return {
    key: `bank-${String(first).padStart(3, "0")}`,
    bank: list,
    placement,
    category,
    // On a hub, bank order; on another page, after that page's own FAQs.
    order: placement.startsWith("hub:") ? first * 10 : 1000 + first,
    status: o.confirm ? "draft" : "published",
    verification: o.confirm ? "needs-confirmation" : "verified",
    intent: o.intent ?? CATEGORY_INTENT[category],
    lastReviewed: FAQ_REVIEWED_ON,
    related: o.related,
    notes: o.confirm ? `NEEDS BUSINESS CONFIRMATION: ${o.confirm}` : undefined,
    keywords: o.kw
      ? {
          en: { primary: o.kw.en[0], secondary: o.kw.en.slice(1) },
          fr: { primary: o.kw.fr[0], secondary: o.kw.fr.slice(1) },
        }
      : undefined,
    copy: { en: { q: en[0], a: en[1] }, fr: { q: fr[0], a: fr[1] } },
  };
}
