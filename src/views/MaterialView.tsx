import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/Faq";
import { PageHero } from "@/components/blocks/PageHero";
import { CheckList, Steps, LinkList } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { onlyPublished } from "@/content";
import { getMaterial } from "@/content/source";
import { MATERIALS, SERVICES } from "@/content/registry";
import { site } from "@/data/site";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

export async function MaterialContent({ locale, slug }: { locale: Locale; slug: string }) {
  const entry = await getMaterial(slug);
  const reg = MATERIALS.find((m) => m.slug === slug);
  if (!entry || !reg || reg.status !== "published") notFound();
  const t = getDictionary(locale);
  const m = t.material;
  const c = entry.copy[locale];
  const path = `/materials/${slug}`;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.materials, path: lp(locale, "/materials") },
    { name: reg.label[locale], path: lp(locale, path) },
  ];
  const quoteHref = `${lp(locale, "/collection")}?service=scrap&material=${slug}`;
  const mailSubject = encodeURIComponent(`${locale === "fr" ? "Soumission pour rebuts" : "Scrap quote"}: ${reg.label[locale]}`);
  const label = (list: { slug: string; label: { en: string; fr: string } }[], s: string) =>
    list.find((x) => x.slug === s)?.label[locale] ?? s;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: c.h1,
            description: c.seo.description,
            path,
            locale,
            serviceType: locale === "fr" ? "Achat de rebuts électroniques" : "Electronic scrap purchasing",
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={m.eyebrow}
        title={c.h1}
        intro={c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        actions={
          <>
            <Button href={quoteHref} size="lg" track={`material_${slug}_sell`}>
              {c.ctaPrimary}
            </Button>
            <Button href={`mailto:${site.email}?subject=${mailSubject}`} size="lg" variant="secondary">
              {t.common.requestScrapQuote}
            </Button>
          </>
        }
        aside={
          <div className="rounded-md border border-line bg-paper p-6">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{m.atAGlance}</h2>
            <dl className="mt-4 divide-y divide-line text-[15.5px]">
              <div className="pb-4">
                <dt className="font-semibold text-ink">{m.glanceTypes}</dt>
                <dd className="mt-1 text-ink-2">{c.types.slice(0, 6).join(", ")}</dd>
              </div>
              <div className="py-4">
                <dt className="font-semibold text-ink">{m.glanceBuyer}</dt>
                <dd className="mt-1 text-ink-2">{m.glanceBuyerValue}</dd>
              </div>
              <div className="pt-4">
                <dt className="font-semibold text-ink">{m.glancePricing}</dt>
                <dd className="mt-1 text-ink-2">{m.glancePricingValue}</dd>
              </div>
            </dl>
          </div>
        }
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{m.types}</h2>
            <CheckList items={c.types} columns={2} className="mt-6" />
          </div>
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{m.condition}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.condition}</p>
            <p className="mt-5 border-l-2 border-lime pl-4 text-[15.5px] leading-relaxed text-ink-2">{m.regulated}</p>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{m.preparation}</h2>
            <CheckList items={c.preparation} className="mt-6" />
          </div>
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{m.suppliers}</h2>
            <CheckList items={c.suppliers} className="mt-6" />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(24px,2.8vw,30px)]">{m.valuation}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.valuation}</p>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{m.valuationStandard}</p>
            </div>
            <div>
              <h2 className="text-[clamp(24px,2.8vw,30px)]">{m.logistics}</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.logistics}</p>
            </div>
          </div>
          <div className="mt-14">
            <SectionHeading title={m.quote} as="h2" />
            <div className="mt-8">
              <Steps items={m.quoteSteps} />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container narrow>
          <FaqList locale={locale} items={c.faqs} title={t.common.faqTitle} />
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <LinkList
            title={t.common.relatedMaterials}
            columns={1}
            links={onlyPublished.materials(entry.relatedMaterials).map((s) => ({ label: label(MATERIALS, s), href: lp(locale, `/materials/${s}`) }))}
          />
          <LinkList
            title={t.common.relatedServices}
            columns={1}
            links={onlyPublished.services(entry.relatedServices).map((s) => ({ label: label(SERVICES, s), href: lp(locale, `/services/${s}`) }))}
          />
        </Container>
      </Section>

      <CtaBand
        locale={locale}
        title={t.common.weBuyScrap}
        body={m.valuationStandard}
        primaryLabel={m.sellCta}
        primaryHref={quoteHref}
        secondary={{ label: t.common.viewAllMaterials, href: lp(locale, "/materials") }}
        track={`material_${slug}_cta`}
      />
    </>
  );
}
