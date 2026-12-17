import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Markdown, markdownHeadings } from "@/components/ui/Markdown";
import { PageHero } from "@/components/blocks/PageHero";
import { LinkList } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { getGuides } from "@/content/source";
import { placementLabel } from "@/views/FaqViews";
import type { GuideEntry, L } from "@/content/types";
import { articleSchema, breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

export const GUIDES_INDEX: L<{ h1: string; intro: string; seo: { title: string; description: string } }> = {
  en: {
    h1: "Guides to electronics recycling and electronic scrap",
    intro: "Practical guides for businesses: preparing scrap for evaluation, choosing between municipal drop-off and commercial recycling, and destroying data on retired drives.",
    seo: {
      title: "Electronics Recycling & E-Scrap Guides | Suntech Recycle",
      description: "Practical guides for businesses on preparing electronic scrap, municipal drop-off versus commercial recycling, and data destruction for drives and SSDs.",
    },
  },
  fr: {
    h1: "Guides sur le recyclage électronique et les rebuts électroniques",
    intro: "Des guides pratiques pour les entreprises : préparer des rebuts pour l’évaluation, choisir entre le dépôt municipal et le recyclage commercial, et détruire les données des disques retirés.",
    seo: {
      title: "Guides de recyclage électronique et de rebuts | Suntech Recycle",
      description: "Guides pratiques pour les entreprises : préparer des rebuts électroniques, dépôt municipal ou recyclage commercial, et destruction des données des disques.",
    },
  },
};

const UI: L<{ guides: string; reviewed: string; onThisPage: string; related: string; read: string; ctaTitle: string; ctaBody: string; contact: string }> = {
  en: {
    guides: "Guides",
    reviewed: "Last reviewed",
    onThisPage: "On this page",
    related: "Related pages",
    read: "Read the guide",
    ctaTitle: "Ready to recycle or sell your electronic scrap?",
    ctaBody: "Send us your equipment list or a description of the lot. Collection is free for businesses with 12 or more items, and we reply within one business day.",
    contact: "Ask a question",
  },
  fr: {
    guides: "Guides",
    reviewed: "Dernière révision",
    onThisPage: "Sur cette page",
    related: "Pages connexes",
    read: "Lire le guide",
    ctaTitle: "Prêt à recycler ou à vendre vos rebuts électroniques?",
    ctaBody: "Envoyez-nous votre liste d’équipement ou une description du lot. La collecte est gratuite pour les entreprises à partir de 12 articles, et nous répondons en un jour ouvrable.",
    contact: "Poser une question",
  },
};

function formatDate(iso: string, locale: Locale) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(d);
}

/** Label for a related path such as /services/itad or /faqs/data-destruction. */
function relatedLabel(path: string, locale: Locale): string {
  const [, section, slug] = path.split("/");
  const t = getDictionary(locale);
  if (!slug) {
    const map: Record<string, string> = {
      materials: t.common.materials,
      services: t.common.services,
      faqs: "FAQ",
      collection: t.common.requestCollection,
      contact: t.common.contact,
    };
    return map[section] ?? path;
  }
  const type = { services: "service", materials: "material", industries: "industry", locations: "location", faqs: "hub" }[section];
  if (!type) return path;
  const label = placementLabel(`${type}:${slug}`, locale);
  if (type !== "hub") return label;
  return locale === "fr" ? `FAQ : ${label}` : `FAQ: ${label}`;
}

export async function GuidesIndexContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const ui = UI[locale];
  const c = GUIDES_INDEX[locale];
  const guides = await getGuides();
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: ui.guides, path: lp(locale, "/guides") },
  ];
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          itemListSchema(c.h1, guides.map((g) => ({ name: g.copy[locale].title, path: lp(locale, `/guides/${g.slug}`) }))),
        ]}
      />
      <PageHero crumbs={crumbs} breadcrumbLabel={t.common.breadcrumb} title={c.h1} intro={<p>{c.intro}</p>} />
      <Section>
        <Container>
          <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug} className="border-t-2 border-ink pt-5">
                <h2 className="text-[21px]">
                  <Link href={lp(locale, `/guides/${g.slug}`)} className="hover:text-green">
                    {g.copy[locale].title}
                  </Link>
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{g.copy[locale].summary}</p>
                <Link href={lp(locale, `/guides/${g.slug}`)} className="mt-4 inline-flex items-center gap-2 text-[15.5px] font-semibold text-green hover:text-green-dark">
                  {ui.read}
                  <Icon name="arrow-right" size={17} />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand locale={locale} title={ui.ctaTitle} body={ui.ctaBody} secondary={{ label: ui.contact, href: lp(locale, "/contact") }} track="guides_index_cta" />
    </>
  );
}

export async function GuideContent({ locale, guide }: { locale: Locale; guide: GuideEntry | undefined }) {
  if (!guide) notFound();
  const t = getDictionary(locale);
  const ui = UI[locale];
  const c = guide.copy[locale];
  const path = `/guides/${guide.slug}`;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: ui.guides, path: lp(locale, "/guides") },
    { name: c.title, path: lp(locale, path) },
  ];
  const headings = markdownHeadings(c.body);
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: c.title,
            description: c.seo.description,
            path,
            locale,
            datePublished: guide.publishedOn,
            dateModified: guide.lastReviewed || guide.publishedOn,
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={ui.guides}
        title={c.title}
        intro={
          <>
            <p>{c.summary}</p>
            {guide.lastReviewed && (
              <p className="mt-3 text-[15px] text-muted">
                {ui.reviewed}: <time dateTime={guide.lastReviewed}>{formatDate(guide.lastReviewed, locale)}</time>
              </p>
            )}
          </>
        }
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="max-w-[72ch]">
            <Markdown source={c.body} locale={locale} />
          </article>
          {headings.length > 2 && (
            <aside className="order-first lg:order-none">
              <nav aria-labelledby="guide-toc" className="lg:sticky lg:top-28">
                <h2 id="guide-toc" className="text-[15px] font-semibold uppercase tracking-[0.06em] text-green">
                  {ui.onThisPage}
                </h2>
                <ul className="mt-3 space-y-2 border-l border-line pl-4 text-[15px]">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-ink-2 hover:text-green">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href={lp(locale, "/collection")} track={`guide_${guide.slug}_aside`}>
                    {t.common.requestCollection}
                  </Button>
                </div>
              </nav>
            </aside>
          )}
        </Container>
      </Section>
      {guide.related.length > 0 && (
        <Section tone="surface">
          <Container>
            <LinkList
              title={ui.related}
              links={guide.related.map((p) => ({ label: relatedLabel(p, locale), href: lp(locale, p) }))}
              columns={3}
            />
          </Container>
        </Section>
      )}
      <CtaBand locale={locale} title={ui.ctaTitle} body={ui.ctaBody} secondary={{ label: ui.contact, href: lp(locale, "/contact") }} track={`guide_${guide.slug}_cta`} />
    </>
  );
}
