import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/blocks/PageHero";
import { Steps } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { SERVICES, SERVICE_GROUPS, MATERIALS, INDUSTRIES, published, type ServiceGroup } from "@/content/registry";
import { getSummaries } from "@/content/source";
import { site } from "@/data/site";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/** A bordered list of catalogue links with one-line summaries. */
function CatalogueList({ items }: { items: { label: string; summary: string; href: string }[] }) {
  return (
    <ul className="grid gap-x-10 border-t border-line md:grid-cols-2">
      {items.map((it) => (
        <li key={it.href} className="border-b border-line">
          <Link href={it.href} className="group flex items-start justify-between gap-6 py-5">
            <span>
              <span className="block text-[18px] font-semibold text-ink group-hover:text-green">{it.label}</span>
              <span className="mt-1 block text-[15.5px] leading-relaxed text-ink-2">{it.summary}</span>
            </span>
            <Icon name="arrow-right" size={20} className="mt-1 shrink-0 text-green" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ── Services ─────────────────────────────────────────────────────────── */
export async function ServicesIndexContent({ locale }: { locale: Locale }) {
  const summaries = await getSummaries("services");
  const t = getDictionary(locale);
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.services, path: lp(locale, "/services") },
  ];
  const groups: ServiceGroup[] = ["recycling", "security", "scrap"];
  const svc = published(SERVICES);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          itemListSchema(t.servicesIndex.h1, svc.map((s) => ({ name: s.label[locale], path: lp(locale, `/services/${s.slug}`) }))),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        title={t.servicesIndex.h1}
        intro={<p>{t.servicesIndex.intro}</p>}
        actions={
          <>
            <Button href={lp(locale, "/collection")} size="lg" track="services_index_hero">
              {t.common.requestCollection}
            </Button>
            <Button href={lp(locale, "/materials")} size="lg" variant="secondary">
              {t.common.weBuyScrap}
            </Button>
          </>
        }
      />
      {groups.map((g, i) => (
        <Section key={g} tone={i % 2 ? "surface" : "paper"}>
          <Container>
            <SectionHeading title={SERVICE_GROUPS[g][locale]} />
            <div className="mt-8">
              <CatalogueList
                items={svc
                  .filter((s) => s.group === g)
                  .map((s) => ({
                    label: s.label[locale],
                    summary: summaries.get(s.slug)?.[locale] ?? "",
                    href: lp(locale, `/services/${s.slug}`),
                  }))}
              />
            </div>
          </Container>
        </Section>
      ))}
      <CtaBand locale={locale} title={t.template.ctaTitle} body={t.template.ctaBody} track="services_index_cta" />
    </>
  );
}

/* ── Materials (We buy electronic scrap) ──────────────────────────────── */
export async function MaterialsIndexContent({ locale }: { locale: Locale }) {
  const summaries = await getSummaries("materials");
  const t = getDictionary(locale);
  const m = t.material;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.materials, path: lp(locale, "/materials") },
  ];
  const mats = published(MATERIALS);
  const quoteHref = `${lp(locale, "/collection")}?service=scrap`;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          itemListSchema(t.materialsIndex.catalogue, mats.map((x) => ({ name: x.label[locale], path: lp(locale, `/materials/${x.slug}`) }))),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={t.nav.scrap}
        title={t.materialsIndex.h1}
        intro={<p>{t.materialsIndex.intro}</p>}
        actions={
          <>
            <Button href={quoteHref} size="lg" track="materials_index_hero">
              {t.common.requestScrapQuote}
            </Button>
            <Button href={`tel:${site.phone.tel}`} size="lg" variant="secondary">
              {t.common.callUs} {locale === "fr" ? site.phone.displayFr : site.phone.display}
            </Button>
          </>
        }
      />
      <Section>
        <Container>
          <SectionHeading title={t.materialsIndex.catalogue} />
          <div className="mt-8">
            <CatalogueList
              items={mats.map((x) => ({
                label: x.label[locale],
                summary: summaries.get(x.slug)?.[locale] ?? "",
                href: lp(locale, `/materials/${x.slug}`),
              }))}
            />
          </div>
        </Container>
      </Section>
      <Section tone="surface">
        <Container>
          <SectionHeading title={t.materialsIndex.howTitle} />
          <div className="mt-10">
            <Steps items={m.quoteSteps} />
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-[22px]">{m.valuation}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink-2">{m.valuationStandard}</p>
            </div>
            <p className="self-end border-l-2 border-lime pl-4 text-[16px] leading-relaxed text-ink-2">{m.regulated}</p>
          </div>
        </Container>
      </Section>
      <CtaBand
        locale={locale}
        title={t.common.weBuyScrap}
        body={m.valuationStandard}
        primaryLabel={m.sellCta}
        primaryHref={quoteHref}
        track="materials_index_cta"
      />
    </>
  );
}

/* ── Industries ───────────────────────────────────────────────────────── */
export async function IndustriesIndexContent({ locale }: { locale: Locale }) {
  const summaries = await getSummaries("industries");
  const t = getDictionary(locale);
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.industries, path: lp(locale, "/industries") },
  ];
  const list = published(INDUSTRIES);
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          itemListSchema(t.industriesIndex.h1, list.map((x) => ({ name: x.label[locale], path: lp(locale, `/industries/${x.slug}`) }))),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        title={t.industriesIndex.h1}
        intro={<p>{t.industriesIndex.intro}</p>}
        actions={
          <Button href={lp(locale, "/collection")} size="lg" track="industries_index_hero">
            {t.common.requestCollection}
          </Button>
        }
      />
      <Section>
        <Container>
          <CatalogueList
            items={list.map((x) => ({
              label: x.label[locale],
              summary: summaries.get(x.slug)?.[locale] ?? "",
              href: lp(locale, `/industries/${x.slug}`),
            }))}
          />
        </Container>
      </Section>
      <CtaBand locale={locale} title={t.template.ctaTitle} body={t.template.ctaBody} track="industries_index_cta" />
    </>
  );
}
