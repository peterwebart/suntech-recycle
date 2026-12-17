/**
 * Builds Payload field definitions from the site's typed seed content, and
 * converts documents between the CMS shape and the site's content types.
 *
 * Why: every page type already has a precise TypeScript shape and complete
 * English/French seed data. Inferring the CMS schema from that data keeps the
 * admin, the database and the website in step without hand-maintaining a
 * second, parallel schema for each page type.
 *
 * Conventions:
 *   - string            → text (textarea when long or a body-like key)
 *   - string[]          → array of rows with one `value` field
 *   - object[]          → array whose row fields are inferred from the items
 *   - object            → group
 *   - number / boolean  → number / checkbox
 */
import type { Field } from "payload";

export type Json = string | number | boolean | null | undefined | Json[] | { [k: string]: Json };

const LABELS: Record<string, string> = {
  h1: "Main heading (H1)",
  seo: "Search engine listing",
  q: "Question",
  a: "Answer",
  faqs: "FAQs",
  cta: "Call to action",
  ctaPrimary: "Main button label",
  metaTitle: "Meta title",
  metaDescription: "Meta description",
  primary: "Primary keyword",
  secondary: "Secondary keywords",
  intent: "Search intent",
  keywords: "Keyword plan (internal)",
  imageAlt: "Image description (alt text)",
};

const LONG_KEYS = /^(a|body|intro|summary|description|availability|condition|valuation|logistics|serviceModel|closingBody|note|.*Body|.*Intro|.*Note|confirmationNote)$/;

export function humanize(key: string): string {
  if (LABELS[key]) return LABELS[key];
  const words = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Deep-merges many samples so optional keys present on any entry are kept. */
export function mergeSamples(samples: Json[]): Json {
  const defined = samples.filter((s) => s !== undefined && s !== null);
  if (!defined.length) return undefined;
  const first = defined[0];
  if (Array.isArray(first)) {
    const items = defined.flatMap((s) => (Array.isArray(s) ? s : []));
    return items.length ? [mergeSamples(items)] : [];
  }
  if (typeof first === "object") {
    const keys = new Set(defined.flatMap((s) => (s && typeof s === "object" && !Array.isArray(s) ? Object.keys(s) : [])));
    const out: { [k: string]: Json } = {};
    for (const k of keys) {
      out[k] = mergeSamples(defined.map((s) => (s && typeof s === "object" && !Array.isArray(s) ? (s as Record<string, Json>)[k] : undefined)));
    }
    return out;
  }
  // Keep the longest string so text vs textarea is decided on real content.
  if (typeof first === "string") {
    return (defined as string[]).reduce((a, b) => (b.length > a.length ? b : a), "");
  }
  return first;
}

const INTENT_OPTIONS = [
  { label: "Transactional", value: "transactional" },
  { label: "Commercial investigation", value: "commercial" },
  { label: "Informational", value: "informational" },
  { label: "Local", value: "local" },
];

export function inferFields(sample: Json, omit: string[] = []): Field[] {
  if (!sample || typeof sample !== "object" || Array.isArray(sample)) return [];
  const fields: Field[] = [];
  for (const [key, value] of Object.entries(sample)) {
    if (omit.includes(key) || value === undefined) continue;
    const label = humanize(key);
    if (key === "intent") {
      fields.push({ name: key, label, type: "select", options: INTENT_OPTIONS });
    } else if (typeof value === "string" || value === null) {
      const long = typeof value === "string" && (value.length > 90 || LONG_KEYS.test(key));
      fields.push(long ? { name: key, label, type: "textarea" } : { name: key, label, type: "text" });
    } else if (typeof value === "number") {
      fields.push({ name: key, label, type: "number" });
    } else if (typeof value === "boolean") {
      fields.push({ name: key, label, type: "checkbox" });
    } else if (Array.isArray(value)) {
      const item = value[0];
      if (item === undefined || typeof item === "string") {
        const long = typeof item === "string" && (item.length > 90 || LONG_KEYS.test(key));
        fields.push({
          name: key,
          label,
          type: "array",
          labels: { singular: "Item", plural: label },
          fields: [
            long
              ? { name: "value", label: "Text", type: "textarea", required: true }
              : { name: "value", label: "Text", type: "text", required: true },
          ],
        });
      } else if (item && typeof item === "object" && !Array.isArray(item)) {
        fields.push({ name: key, label, type: "array", fields: inferFields(item) });
      }
    } else if (typeof value === "object") {
      fields.push({ name: key, label, type: "group", fields: inferFields(value) });
    }
  }
  return fields;
}

/** Site shape → CMS shape: string arrays become `{ value }` rows. */
export function toCms(value: Json): Json {
  if (Array.isArray(value)) {
    return value.map((v) => (typeof v === "string" ? { value: v } : toCms(v)));
  }
  if (value && typeof value === "object") {
    const out: { [k: string]: Json } = {};
    for (const [k, v] of Object.entries(value)) if (v !== undefined) out[k] = toCms(v);
    return out;
  }
  return value;
}

/** CMS shape → site shape: `{ value }` rows become strings; ids and nulls go. */
export function fromCms(value: unknown): Json {
  if (Array.isArray(value)) {
    const isValueRows =
      value.length > 0 &&
      value.every((v) => v && typeof v === "object" && "value" in v && Object.keys(v).every((k) => k === "value" || k === "id"));
    if (isValueRows) return value.map((v) => (v as { value: Json }).value);
    return value.map((v) => fromCms(v));
  }
  if (value && typeof value === "object") {
    const out: { [k: string]: Json } = {};
    for (const [k, v] of Object.entries(value)) {
      if (k === "id" || v === null || v === undefined) continue;
      out[k] = fromCms(v);
    }
    return out;
  }
  return value as Json;
}

/**
 * Overlays CMS values on the seed. A value that is missing or empty in the CMS
 * (null, "", or a list with no rows, e.g. a field added after the document
 * was created) falls back to the built-in copy, so a page never renders with
 * a blank heading or an empty section; anything an editor filled in wins.
 */
export function overlay<T>(seed: T, cms: unknown): T {
  if (cms === undefined || cms === null || cms === "") return seed;
  if (Array.isArray(seed) || Array.isArray(cms)) {
    return (Array.isArray(cms) && cms.length > 0 ? cms : seed) as T;
  }
  if (seed && typeof seed === "object" && typeof cms === "object") {
    const out: Record<string, unknown> = { ...(seed as Record<string, unknown>) };
    for (const [k, v] of Object.entries(cms as Record<string, unknown>)) {
      out[k] = overlay((seed as Record<string, unknown>)[k], v);
    }
    return out as T;
  }
  return cms as T;
}

/** Removes keys (top level) from an object; used to keep FAQs out of page copy. */
export function omitKeys<T extends object>(obj: T, keys: string[]): Json {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) if (!keys.includes(k)) out[k] = v;
  return out as Json;
}
