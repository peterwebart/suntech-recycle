import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/Faq";
import { PageHero } from "@/components/blocks/PageHero";
import { CheckList, Points, Steps, LinkList } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { onlyPublished } from "@/content";
import { getIndustry } from "@/content/source";
import { INDUSTRIES, SERVICES, MATERIALS } from "@/content/registry";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

export async function IndustryContent({ locale, slug }: { locale: Locale; slug: string }) {
  const entry = await getIndustry(slug);
  const reg = INDUSTRIES.find((i) => i.slug === slug);
  if (!entry || !reg || reg.status !== "published") notFound();
  const t = getDictionary(locale);
  const c = entry.copy[locale];
  const path = `/industries/${slug}`;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.industries, path: lp(locale, "/industries") },
    { name: reg.label[locale], path: lp(locale, path) },
  ];
  const label = (list: { slug: string; label: { en: string; fr: string } }[], s: string) =>
    list.find((x) => x.slug === s)?.label[locale] ?? s;

  return (
    <>
      <JsonLd data={[serviceSchema({ name: c.h1, description: c.seo.description, path, locale }), breadcrumbSchema(crumbs)]} />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={t.common.industries}
        title={c.h1}
        intro={c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        actions={
          <>
            <Button href={lp(locale, "/collection")} size="lg" track={`industry_${slug}_hero`}>
              {t.common.requestCollection}
            </Button>
            <Button href={lp(locale, "/contact")} size="lg" variant="secondary">
              {t.common.requestQuote}
            </Button>
          </>
        }
      />

      <Section>
        <Container>
          <SectionHeading title={t.industry.challenges} />
          <div className="mt-10">
            <Points items={c.challenges} columns={c.challenges.length === 4 ? 2 : 3} />
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{t.industry.equipment}</h2>
            <CheckList items={c.equipment} className="mt-6" />
          </div>
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{t.industry.approach}</h2>
            <div className="mt-8">
              <Steps items={c.approach} />
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container narrow>
          <FaqList locale={locale} items={c.faqs} title={t.common.faqTitle} />
        </Container>
      </Section>

      <Section tone="surface">
        <Container className="grid gap-12 lg:grid-cols-2">
          <LinkList
            title={t.industry.services}
            columns={1}
            links={onlyPublished.services(entry.relatedServices).map((s) => ({ label: label(SERVICES, s), href: lp(locale, `/services/${s}`) }))}
          />
          <LinkList
            title={t.industry.materials}
            columns={1}
            links={onlyPublished.materials(entry.relatedMaterials).map((s) => ({ label: label(MATERIALS, s), href: lp(locale, `/materials/${s}`) }))}
          />
        </Container>
      </Section>

      <CtaBand locale={locale} title={t.template.ctaTitle} body={t.template.ctaBody} track={`industry_${slug}_cta`} />
    </>
  );
}
