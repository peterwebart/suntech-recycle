/**
 * First-run seed: copies the site's built-in content into the database so
 * the admin shows every page, FAQ and guide. Each item is seeded once and
 * remembered in the hidden "cms-state" global, so an FAQ or guide deleted in
 * the admin is never re-created; items added to the code in a later release
 * are added on the next start.
 *
 * Also creates the first admin user from PAYLOAD_ADMIN_EMAIL and
 * PAYLOAD_ADMIN_PASSWORD when no user exists yet.
 */
import type { Payload, CollectionSlug, GlobalSlug } from "payload";
import { allFaqSeed } from "@/content/faqs";
import { GUIDES } from "@/content/guides";
import { toCms, type Json } from "./infer";
import { CATALOGUE, PAGES, catalogueSeedDocs, certSeedDoc, pageSeedDoc } from "./content";
import { isBuildPhase } from "./env";

const context = { seeding: true };

async function inBatches<T>(items: T[], size: number, run: (item: T) => Promise<void>) {
  for (let i = 0; i < items.length; i += size) {
    await Promise.all(items.slice(i, i + size).map(run));
  }
}

async function existingValues(payload: Payload, collection: CollectionSlug, field: string): Promise<Set<string>> {
  const res = await payload.find({ collection, pagination: false, depth: 0, select: { [field]: true } as never });
  return new Set(res.docs.map((d) => String((d as unknown as Record<string, unknown>)[field])));
}

function faqDoc(f: ReturnType<typeof allFaqSeed>[number]) {
  return {
    key: f.key,
    question: f.copy.en.q,
    placement: f.placement,
    category: f.category,
    order: f.order,
    status: f.status,
    verification: f.verification,
    intent: f.intent,
    lastReviewed: f.lastReviewed,
    bank: f.bank?.join(", ") ?? null,
    notes: f.notes ?? null,
    related: (f.related ?? []).map((value) => ({ value })),
    en: {
      q: f.copy.en.q,
      a: f.copy.en.a,
      primary: f.keywords?.en.primary ?? null,
      secondary: (f.keywords?.en.secondary ?? []).map((value) => ({ value })),
    },
    fr: {
      q: f.copy.fr.q,
      a: f.copy.fr.a,
      primary: f.keywords?.fr.primary ?? null,
      secondary: (f.keywords?.fr.secondary ?? []).map((value) => ({ value })),
    },
  };
}

function guideDoc(g: (typeof GUIDES)[number]) {
  return {
    title: g.copy.en.title,
    slug: g.slug,
    frSlug: g.frSlug,
    status: g.status,
    verification: g.verification,
    category: g.category,
    publishedOn: g.publishedOn,
    lastReviewed: g.lastReviewed,
    related: g.related.map((value) => ({ value })),
    en: toCms(g.copy.en as unknown as Json),
    fr: toCms(g.copy.fr as unknown as Json),
  };
}

async function seedFirstAdmin(payload: Payload) {
  const email = process.env.PAYLOAD_ADMIN_EMAIL?.trim();
  const password = process.env.PAYLOAD_ADMIN_PASSWORD;
  const { totalDocs } = await payload.count({ collection: "users" });
  if (totalDocs > 0) return;
  if (!email || !password) {
    payload.logger.warn("[cms] No admin user yet. Set PAYLOAD_ADMIN_EMAIL and PAYLOAD_ADMIN_PASSWORD and restart to create one.");
    return;
  }
  if (password.length < 12) {
    payload.logger.error("[cms] PAYLOAD_ADMIN_PASSWORD must be at least 12 characters. No admin user created.");
    return;
  }
  await payload.create({ collection: "users", data: { email, password, name: "Administrator" }, context });
  payload.logger.info(`[cms] Created admin user ${email}. Sign in at /admin and remove PAYLOAD_ADMIN_PASSWORD from the environment.`);
}

export async function seedCms(payload: Payload): Promise<void> {
  if (isBuildPhase() || process.env.PAYLOAD_SEED === "false") return;

  await seedFirstAdmin(payload);

  const state = await payload.findGlobal({ slug: "cms-state" as GlobalSlug, depth: 0 });
  const seeded = new Set<string>(Array.isArray((state as { seeded?: unknown }).seeded) ? ((state as { seeded: string[] }).seeded) : []);
  const before = seeded.size;

  // Catalogue pages
  for (const def of CATALOGUE) {
    const have = await existingValues(payload, def.slug as CollectionSlug, "slug");
    const todo = catalogueSeedDocs(def).filter((d) => !seeded.has(`${def.slug}:${d.slug}`));
    await inBatches(todo, 4, async (doc) => {
      if (!have.has(doc.slug)) {
        await payload.create({ collection: def.slug as CollectionSlug, data: doc as never, context });
      }
      seeded.add(`${def.slug}:${doc.slug}`);
    });
  }

  // FAQs
  {
    const have = await existingValues(payload, "faqs" as CollectionSlug, "key");
    const todo = allFaqSeed().filter((f) => !seeded.has(`faqs:${f.key}`));
    await inBatches(todo, 8, async (f) => {
      if (!have.has(f.key)) await payload.create({ collection: "faqs" as CollectionSlug, data: faqDoc(f) as never, context });
      seeded.add(`faqs:${f.key}`);
    });
  }

  // Guides
  {
    const have = await existingValues(payload, "guides" as CollectionSlug, "slug");
    for (const g of GUIDES) {
      if (seeded.has(`guides:${g.slug}`)) continue;
      if (!have.has(g.slug)) await payload.create({ collection: "guides" as CollectionSlug, data: guideDoc(g) as never, context });
      seeded.add(`guides:${g.slug}`);
    }
  }

  // Site pages and certificates
  for (const p of PAGES) {
    if (seeded.has(`global:${p.slug}`)) continue;
    await payload.updateGlobal({ slug: p.slug as GlobalSlug, data: pageSeedDoc(p.slug) as never, context });
    seeded.add(`global:${p.slug}`);
  }
  if (!seeded.has("global:certificates")) {
    await payload.updateGlobal({ slug: "certificates" as GlobalSlug, data: certSeedDoc() as never, context });
    seeded.add("global:certificates");
  }

  if (seeded.size !== before) {
    await payload.updateGlobal({ slug: "cms-state" as GlobalSlug, data: { seeded: [...seeded] } as never, context });
    payload.logger.info(`[cms] Seeded ${seeded.size - before} item(s) from the built-in content.`);
  }
}
