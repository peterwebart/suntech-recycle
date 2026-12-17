import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button, ArrowLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { FaqList } from "@/components/ui/Faq";
import { CertMarks } from "@/components/ui/CertMarks";
import { PageHero } from "@/components/blocks/PageHero";
import { CheckList, Steps, Points, LinkList } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { onlyPublished } from "@/content";
import { getService } from "@/content/source";
import { SERVICES, SERVICE_GROUPS, MATERIALS, INDUSTRIES, LOCATIONS, HEADLINE_MARKETS } from "@/content/registry";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

export async function ServiceContent({ locale, slug }: { locale: Locale; slug: string }) {
  const entry = await getService(slug);
  const reg = SERVICES.find((s) => s.slug === slug);
  if (!entry || !reg || reg.status !== "published") notFound();
  const t = getDictionary(locale);
  const c = entry.copy[locale];
  const path = `/services/${slug}`;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.services, path: lp(locale, "/services") },
    { name: reg.label[locale], path: lp(locale, path) },
  ];
  const label = (list: { slug: string; label: { en: string; fr: string } }[], s: string) =>
    list.find((x) => x.slug === s)?.label[locale] ?? s;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: reg.label[locale], description: c.seo.description, path, locale }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={SERVICE_GROUPS[reg.group][locale]}
        title={c.h1}
        intro={c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        actions={
          <>
            <Button href={lp(locale, "/collection")} size="lg" track={`service_${slug}_hero`}>
              {t.common.requestCollection}
            </Button>
            <Button href={lp(locale, "/contact")} size="lg" variant="secondary">
              {t.common.requestQuote}
            </Button>
          </>
        }
        aside={entry.image ? <Photo mediaKey={entry.image} locale={locale} priority sizes="(max-width: 1024px) 100vw, 40vw" caption /> : undefined}
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{t.template.audience}</h2>
            <CheckList items={c.audience} className="mt-6" />
          </div>
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{c.equipmentTitle}</h2>
            <CheckList items={c.equipment} className="mt-6" />
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <SectionHeading title={t.template.process} />
          <div className="mt-10">
            <Steps items={c.process} />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title={t.template.benefits} />
          <div className="mt-10">
            <Points items={c.benefits} columns={c.benefits.length === 4 ? 2 : 3} />
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{t.template.availability}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.availability}</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15.5px]">
              {HEADLINE_MARKETS.map((m) => (
                <li key={m}>
                  <Link href={lp(locale, `/locations/${m}`)} className="font-semibold text-green underline-offset-4 hover:underline">
                    {label(LOCATIONS, m)}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <ArrowLink href={lp(locale, "/locations")}>{t.common.viewAllLocations}</ArrowLink>
            </div>
          </div>
          {entry.certifications.length > 0 && (
            <div>
              <h2 className="text-[clamp(24px,2.8vw,30px)]">{t.template.certifications}</h2>
              <div className="mt-6">
                <CertMarks locale={locale} size={60} />
              </div>
              <div className="mt-6">
                <ArrowLink href={lp(locale, "/certifications")}>{t.template.viewCertifications}</ArrowLink>
              </div>
            </div>
          )}
        </Container>
      </Section>

      <Section>
        <Container narrow>
          <FaqList locale={locale} items={c.faqs} title={t.common.faqTitle} />
        </Container>
      </Section>

      <Section tone="surface">
        <Container className="grid gap-12 lg:grid-cols-3">
          <LinkList
            title={t.common.relatedServices}
            columns={1}
            links={onlyPublished.services(entry.relatedServices).map((s) => ({ label: label(SERVICES, s), href: lp(locale, `/services/${s}`) }))}
          />
          <LinkList
            title={t.common.relatedMaterials}
            columns={1}
            links={onlyPublished.materials(entry.relatedMaterials).map((s) => ({ label: label(MATERIALS, s), href: lp(locale, `/materials/${s}`) }))}
          />
          <LinkList
            title={t.common.relatedIndustries}
            columns={1}
            links={onlyPublished.industries(entry.relatedIndustries).map((s) => ({ label: label(INDUSTRIES, s), href: lp(locale, `/industries/${s}`) }))}
          />
        </Container>
      </Section>

      <CtaBand locale={locale} title={t.template.ctaTitle} body={t.template.ctaBody} track={`service_${slug}_cta`} />
    </>
  );
}
