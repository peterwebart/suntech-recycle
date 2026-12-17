import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FaqList } from "@/components/ui/Faq";
import { PageHero } from "@/components/blocks/PageHero";
import { CtaBand } from "@/components/blocks/CtaBand";
import { getPublicFaqs, getGuides } from "@/content/source";
import {
  FAQ_HUBS,
  FAQ_INDEX,
  FAQ_CATEGORIES,
  FAQ_FACTS,
  PAGE_LABELS,
  faqAnchor,
  getFaqHub,
  placementPath,
} from "@/content/faqs/meta";
import { SERVICES, MATERIALS, INDUSTRIES, LOCATIONS, FAQ_HUBS_REG } from "@/content/registry";
import type { FaqCategory, FaqEntry, L } from "@/content/types";
import { breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

const UI: L<{
  faq: string;
  topics: string;
  elsewhere: string;
  elsewhereIntro: string;
  otherTopics: string;
  onPage: string;
  ctaTitle: string;
  ctaBody: string;
  askTitle: string;
  askBody: string;
  ask: string;
  guides: string;
  answersOn: string;
}> = {
  en: {
    faq: "FAQ",
    topics: "Browse by topic",
    elsewhere: "Related questions answered on other pages",
    elsewhereIntro: "These questions are answered on the page about that material, service or location.",
    otherTopics: "Other FAQ topics",
    onPage: "Answered on",
    ctaTitle: "Have electronics to recycle or scrap to sell?",
    ctaBody: "Send us your equipment list or a description of the lot. Collection is free for businesses with 12 or more items, and we reply within one business day.",
    askTitle: "Did not find your question?",
    askBody: "Ask us about accepted materials, collection or data destruction. We reply within one business day.",
    ask: "Ask about accepted materials",
    guides: "Guides",
    answersOn: "Answers on",
  },
  fr: {
    faq: "FAQ",
    topics: "Parcourir par sujet",
    elsewhere: "Questions connexes répondues sur d’autres pages",
    elsewhereIntro: "Ces questions trouvent leur réponse sur la page consacrée à la matière, au service ou à l’emplacement concerné.",
    otherTopics: "Autres sujets de la FAQ",
    onPage: "Réponse sur la page",
    ctaTitle: "Vous avez de l’électronique à recycler ou des rebuts à vendre?",
    ctaBody: "Envoyez-nous votre liste d’équipement ou une description du lot. La collecte est gratuite pour les entreprises à partir de 12 articles, et nous répondons en un jour ouvrable.",
    askTitle: "Vous n’avez pas trouvé votre question?",
    askBody: "Posez-nous vos questions sur les matières acceptées, la collecte ou la destruction des données. Nous répondons en un jour ouvrable.",
    ask: "Questions sur les matières acceptées",
    guides: "Guides",
    answersOn: "Réponses sur",
  },
};

export function placementLabel(placement: string, locale: Locale): string {
  const [type, slug] = placement.split(":");
  const find = (list: { slug: string; label: L<string> }[]) => list.find((e) => e.slug === slug)?.label[locale];
  switch (type) {
    case "service":
      return find(SERVICES) ?? slug;
    case "material":
      return find(MATERIALS) ?? slug;
    case "industry":
      return find(INDUSTRIES) ?? slug;
    case "location":
      return find(LOCATIONS) ?? slug;
    case "hub":
      return find(FAQ_HUBS_REG) ?? slug;
    case "page":
      return PAGE_LABELS[slug]?.[locale] ?? slug;
    default:
      return slug;
  }
}

const answerHref = (f: FaqEntry, locale: Locale) => `${lp(locale, placementPath(f.placement))}#${faqAnchor(f.key)}`;

/** Questions answered on other pages, grouped by category, linking to the answer. */
function ElsewhereList({ faqs, locale, categories }: { faqs: FaqEntry[]; locale: Locale; categories: FaqCategory[] }) {
  const groups = categories
    .map((cat) => ({ cat, items: faqs.filter((f) => f.category === cat) }))
    .filter((g) => g.items.length);
  if (!groups.length) return null;
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {groups.map((g) => (
        <div key={g.cat}>
          <h3 className="text-[19px]">{FAQ_CATEGORIES[g.cat][locale]}</h3>
          <ul className="mt-3 border-t border-line">
            {g.items.map((f) => (
              <li key={f.key} className="border-b border-line">
                <Link href={answerHref(f, locale)} className="group flex items-start justify-between gap-4 py-3">
                  <span>
                    <span className="block text-[15.5px] font-semibold text-ink group-hover:text-green">{f.copy[locale].q}</span>
                    <span className="mt-0.5 block text-[14px] text-muted">
                      {UI[locale].onPage} {placementLabel(f.placement, locale)}
                    </span>
                  </span>
                  <Icon name="arrow-right" size={17} className="mt-1 shrink-0 text-green" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ── /faqs ─────────────────────────────────────────────────────────────── */
export async function FaqIndexContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const ui = UI[locale];
  const c = FAQ_INDEX[locale];
  const [faqs, guides] = await Promise.all([getPublicFaqs(), getGuides()]);
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: ui.faq, path: lp(locale, "/faqs") },
  ];
  const hubQuestions = (slug: string) => faqs.filter((f) => f.placement === `hub:${slug}`);
  const onPages = faqs.filter((f) => !f.placement.startsWith("hub:") && !["quebec", "canada"].includes(f.category));
  const byLocation = faqs.filter((f) => f.placement.startsWith("location:"));
  const pageCategories: FaqCategory[] = ["general", "selling", "boards", "memory", "processors", "servers", "networking", "drives", "cables", "collection", "certifications"];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero crumbs={crumbs} breadcrumbLabel={t.common.breadcrumb} title={c.h1} intro={<p>{c.intro}</p>} />

      <Section aria-labelledby="faq-facts">
        <Container>
          <SectionHeading id="faq-facts" title={c.factsTitle} />
          <dl className="mt-8 grid gap-x-10 gap-y-6 border-t border-line pt-6 md:grid-cols-2">
            {FAQ_FACTS[locale].map((f) => (
              <div key={f.term}>
                <dt className="text-[15px] font-semibold uppercase tracking-[0.06em] text-green">{f.term}</dt>
                <dd className="mt-1.5 text-[16.5px] leading-relaxed text-ink-2">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="faq-topics">
        <Container>
          <SectionHeading id="faq-topics" title={ui.topics} />
          <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-2">
            {FAQ_HUBS.map((h) => {
              const qs = hubQuestions(h.slug);
              return (
                <div key={h.slug} className="border-t-2 border-ink pt-5">
                  <h3 className="text-[21px]">
                    <Link href={lp(locale, `/faqs/${h.slug}`)} className="hover:text-green">
                      {h.copy[locale].label}
                    </Link>
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{h.copy[locale].intro}</p>
                  <ul className="mt-4 space-y-2">
                    {qs.slice(0, 6).map((f) => (
                      <li key={f.key}>
                        <Link href={answerHref(f, locale)} className="text-[15.5px] font-medium text-green underline-offset-2 hover:underline">
                          {f.copy[locale].q}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <Button href={lp(locale, `/faqs/${h.slug}`)} variant="secondary">
                      {ui.answersOn} {h.copy[locale].label.toLowerCase()}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="faq-pages">
        <Container>
          <SectionHeading id="faq-pages" title={c.byPageTitle} intro={<p>{ui.elsewhereIntro}</p>} />
          <div className="mt-10">
            <ElsewhereList faqs={onPages} locale={locale} categories={pageCategories} />
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="faq-locations">
        <Container>
          <SectionHeading id="faq-locations" title={c.byLocationTitle} />
          <div className="mt-10">
            <ElsewhereList faqs={byLocation} locale={locale} categories={["quebec", "canada"]} />
          </div>
          {guides.length > 0 && (
            <div className="mt-14">
              <h3 className="text-[21px]">{ui.guides}</h3>
              <ul className="mt-3 border-t border-line">
                {guides.map((g) => (
                  <li key={g.slug} className="border-b border-line">
                    <Link href={lp(locale, `/guides/${g.slug}`)} className="group flex items-start justify-between gap-4 py-3">
                      <span className="text-[16px] font-semibold text-ink group-hover:text-green">{g.copy[locale].title}</span>
                      <Icon name="arrow-right" size={17} className="mt-1 shrink-0 text-green" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </Section>

      <CtaBand
        locale={locale}
        title={ui.ctaTitle}
        body={ui.ctaBody}
        secondary={{ label: ui.ask, href: lp(locale, "/contact") }}
        track="faq_index_cta"
      />
    </>
  );
}

/* ── /faqs/<topic> ─────────────────────────────────────────────────────── */
export async function FaqHubContent({ locale, slug }: { locale: Locale; slug: string }) {
  const hub = getFaqHub(slug);
  if (!hub) notFound();
  const t = getDictionary(locale);
  const ui = UI[locale];
  const c = hub.copy[locale];
  const faqs = await getPublicFaqs();
  const here = faqs.filter((f) => f.placement === `hub:${slug}`);
  const elsewhere = faqs.filter((f) => f.placement !== `hub:${slug}` && hub.categories.includes(f.category));
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: ui.faq, path: lp(locale, "/faqs") },
    { name: c.label, path: lp(locale, `/faqs/${slug}`) },
  ];
  const items = here.map((f) => ({ ...f.copy[locale], id: faqAnchor(f.key) }));
  const cta: Record<string, { label: string; href: string }> = {
    "selling-electronic-scrap": { label: locale === "fr" ? "Demander une évaluation de rebuts" : "Request a scrap evaluation", href: lp(locale, "/collection?service=scrap") },
    "commercial-collection": { label: locale === "fr" ? "Organiser une collecte commerciale" : "Arrange a commercial collection", href: lp(locale, "/collection") },
    "data-destruction": { label: locale === "fr" ? "Discuter d’un projet de destruction des données" : "Discuss a data destruction project", href: lp(locale, "/collection?service=destruction") },
  };
  const primary = cta[slug] ?? { label: t.common.requestCollection, href: lp(locale, "/collection") };

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={ui.faq}
        title={c.h1}
        intro={<p>{c.intro}</p>}
        actions={
          <>
            <Button href={primary.href} size="lg" track={`faq_${slug}_hero`}>
              {primary.label}
            </Button>
            <Button href={lp(locale, "/contact")} size="lg" variant="secondary">
              {ui.ask}
            </Button>
          </>
        }
      />

      {items.length > 0 && (
        <Section>
          <Container className="max-w-[920px]">
            <FaqList locale={locale} items={items} title={c.label} />
          </Container>
        </Section>
      )}

      {elsewhere.length > 0 && (
        <Section tone="surface" aria-labelledby="faq-elsewhere">
          <Container>
            <SectionHeading id="faq-elsewhere" title={ui.elsewhere} intro={<p>{ui.elsewhereIntro}</p>} />
            <div className="mt-10">
              <ElsewhereList faqs={elsewhere} locale={locale} categories={hub.categories} />
            </div>
          </Container>
        </Section>
      )}

      <Section bordered={elsewhere.length === 0} aria-labelledby="faq-other">
        <Container>
          <h2 id="faq-other" className="text-[22px]">
            {ui.otherTopics}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {FAQ_HUBS.filter((h) => h.slug !== slug).map((h) => (
              <li key={h.slug}>
                <Button href={lp(locale, `/faqs/${h.slug}`)} variant="secondary">
                  {h.copy[locale].label}
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand locale={locale} title={ui.askTitle} body={ui.askBody} primaryLabel={primary.label} primaryHref={primary.href} track={`faq_${slug}_cta`} />
    </>
  );
}
