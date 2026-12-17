import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/blocks/PageHero";
import { Points } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { LocationMap, type MapMarker } from "@/components/map/LocationMap";
import { LOCATIONS, HEADLINE_MARKETS } from "@/content/registry";
import { citiesInProvince } from "@/content";
import type { ProvinceCode } from "@/content/types";
import { site } from "@/data/site";
import { breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/* ── Locations ────────────────────────────────────────────────────────── */
export function LocationsIndexContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const li = t.locationsIndex;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.locations, path: lp(locale, "/locations") },
  ];
  const provinces = LOCATIONS.filter((l) => l.kind === "province" && l.status === "published");
  const label = (slug: string) => LOCATIONS.find((l) => l.slug === slug)?.label[locale] ?? slug;
  const markers: MapMarker[] = provinces.flatMap((p) =>
    citiesInProvince(p.province as ProvinceCode).map((c) => ({ lat: c.lat, lng: c.lng, label: label(c.slug) })),
  );
  markers.push({ lat: site.geo.lat, lng: site.geo.lng, label: t.location.facilityMarker, primary: true });

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        title={li.h1}
        intro={<p>{li.intro}</p>}
        actions={
          <Button href={lp(locale, "/collection")} size="lg" track="locations_index_hero">
            {t.common.requestCollection}
          </Button>
        }
      />
      <Section>
        <Container>
          <SectionHeading title={li.modelTitle} />
          <div className="mt-10">
            <Points items={li.models} />
          </div>
          <p className="mt-8 text-[15.5px] text-muted">{li.note}</p>
        </Container>
      </Section>
      <Section tone="surface">
        <Container>
          <div className="overflow-hidden rounded-md border border-line bg-paper">
            <div className="h-[360px] w-full sm:h-[440px]">
              <LocationMap center={{ lat: 52, lng: -95 }} zoom={3} markers={markers} ariaLabel={li.h1} />
            </div>
          </div>
          <div className="mt-12">
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{li.marketsTitle}</h2>
            <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
              {HEADLINE_MARKETS.map((s) => (
                <li key={s}>
                  <Link href={lp(locale, `/locations/${s}`)} className="inline-flex items-center gap-1.5 text-[17px] font-semibold text-green underline-offset-4 hover:underline">
                    <Icon name="map-pin" size={17} />
                    {label(s)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading title={li.provincesTitle} />
          <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {provinces.map((p) => (
              <div key={p.slug} className="border-t-2 border-ink pt-4">
                <h3 className="text-[20px]">
                  <Link href={lp(locale, `/locations/${p.slug}`)} className="hover:text-green">
                    {p.label[locale]}
                  </Link>
                </h3>
                <ul className="mt-3 grid gap-1.5 text-[15.5px]">
                  {citiesInProvince(p.province as ProvinceCode).map((c) => (
                    <li key={c.slug}>
                      <Link href={lp(locale, `/locations/${c.slug}`)} className="text-ink-2 hover:text-green hover:underline hover:underline-offset-4">
                        {label(c.slug)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="border-t-2 border-ink pt-4">
              <h3 className="text-[20px]">
                <Link href={lp(locale, "/locations/canada")} className="hover:text-green">
                  {label("canada")}
                </Link>
              </h3>
              <ul className="mt-3 grid gap-1.5 text-[15.5px]">
                <li>
                  <Link href={lp(locale, "/locations/united-states")} className="text-ink-2 hover:text-green hover:underline hover:underline-offset-4">
                    {label("united-states")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>
      <CtaBand locale={locale} title={t.template.ctaTitle} body={t.template.ctaBody} track="locations_index_cta" />
    </>
  );
}
