import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section } from "@/components/ui/Container";
import { Button, ArrowLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/blocks/PageHero";
import { CheckList, LinkList } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { LocationMap, type MapMarker } from "@/components/map/LocationMap";
import { citiesInProvince, onlyPublished } from "@/content";
import { getCity, getRegion } from "@/content/source";
import { LOCATIONS, SERVICES, PROVINCE_SLUG, findLocation } from "@/content/registry";
import type { CityEntry, RegionEntry } from "@/content/types";
import { site } from "@/data/site";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/** Services linked from every city page (most relevant to local searches). */
const CITY_SERVICES = [
  "electronics-recycling",
  "computer-recycling",
  "laptop-recycling",
  "server-recycling",
  "secure-data-destruction",
  "hard-drive-shredding",
  "itad",
  "commercial-electronics-collection",
  "electronic-scrap-buying",
];

const facilityMarker = (label: string): MapMarker => ({ lat: site.geo.lat, lng: site.geo.lng, label, primary: true });

function CityPage({ locale, city, province }: { locale: Locale; city: CityEntry; province: RegionEntry | undefined }) {
  const t = getDictionary(locale);
  const tl = t.location;
  const reg = findLocation(city.slug)!;
  const name = reg.label[locale];
  const c = city.copy[locale];
  const provinceSlug = PROVINCE_SLUG[city.province];
  const provinceReg = findLocation(provinceSlug)!;
  const path = `/locations/${city.slug}`;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.locations, path: lp(locale, "/locations") },
    { name: provinceReg.label[locale], path: lp(locale, `/locations/${provinceSlug}`) },
    { name, path: lp(locale, path) },
  ];
  const markers: MapMarker[] = reg.headquarters
    ? [facilityMarker(tl.facilityMarker)]
    : city.tier === "local"
      ? [{ lat: city.lat, lng: city.lng, label: name }, facilityMarker(tl.facilityMarker)]
      : [{ lat: city.lat, lng: city.lng, label: name }];
  const nearby = onlyPublished.locations(city.nearby);
  const others = citiesInProvince(city.province)
    .filter((x) => x.slug !== city.slug && !nearby.includes(x.slug))
    .map((x) => x.slug);
  const label = (s: string) => findLocation(s)?.label[locale] ?? s;
  const svcLabel = (s: string) => SERVICES.find((x) => x.slug === s)?.label[locale] ?? s;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: c.h1,
            description: c.seo.description,
            path,
            locale,
            serviceType: locale === "fr" ? "Recyclage électronique commercial" : "Commercial electronics recycling",
            areaServed: { type: "City", name: `${name}, ${provinceReg.label[locale]}` },
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={reg.headquarters ? `${provinceReg.label[locale]} · ${tl.facilityBadge}` : provinceReg.label[locale]}
        title={c.h1}
        intro={c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        actions={
          <>
            <Button href={lp(locale, "/collection")} size="lg" track={`city_${city.slug}_hero`}>
              {t.common.requestCollection}
            </Button>
            <Button href={`tel:${site.phone.tel}`} size="lg" variant="secondary">
              {t.common.callUs} {locale === "fr" ? site.phone.displayFr : site.phone.display}
            </Button>
          </>
        }
        aside={
          <div className="overflow-hidden rounded-md border border-line bg-paper">
            <div className="h-[300px] w-full sm:h-[340px]">
              <LocationMap
                center={{ lat: city.lat, lng: city.lng }}
                zoom={reg.headquarters ? 12 : city.tier === "local" ? 10 : 11}
                markers={markers}
                ariaLabel={tl.mapLabel(name)}
              />
            </div>
          </div>
        }
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{c.context.title}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.context.body}</p>
          </div>
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{tl.collectionTitle}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{tl.tier[city.tier](name)}</p>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container className="grid gap-12 lg:grid-cols-2">
          <LinkList
            title={tl.servicesTitle(name)}
            columns={1}
            links={onlyPublished.services(CITY_SERVICES).map((s) => ({ label: svcLabel(s), href: lp(locale, `/services/${s}`) }))}
          />
          <div>
            <h2 className="text-[22px]">{tl.equipmentTitle}</h2>
            <CheckList items={tl.equipmentList} className="mt-5" />
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{tl.equipmentNote}</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-3">
          <div>
            <h2 className="text-[22px]">{tl.dataTitle}</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-ink-2">{tl.dataBody}</p>
            <div className="mt-4">
              <ArrowLink href={lp(locale, "/services/secure-data-destruction")}>{svcLabel("secure-data-destruction")}</ArrowLink>
            </div>
          </div>
          <div>
            <h2 className="text-[22px]">{tl.scrapTitle}</h2>
            <p className="mt-4 text-[16.5px] leading-relaxed text-ink-2">{tl.scrapBody}</p>
            <div className="mt-4">
              <ArrowLink href={lp(locale, "/materials")}>{t.common.weBuyScrap}</ArrowLink>
            </div>
          </div>
          {province && (
            <div>
              <h2 className="text-[22px]">{tl.residentsTitle}</h2>
              {/* One sentence here; the full programme description lives on the province page. */}
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-2">{province.copy[locale].program.body.split(/(?<=\.)\s/)[0]}</p>
              <div className="mt-4">
                <ArrowLink href={lp(locale, `/locations/${province.slug}`)}>{province.copy[locale].program.title}</ArrowLink>
              </div>
            </div>
          )}
        </Container>
      </Section>

      {(nearby.length > 0 || city.communities.length > 0) && (
        <Section tone="surface">
          <Container>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{tl.nearbyTitle(name)}</h2>
            {nearby.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {nearby.map((s) => (
                  <li key={s}>
                    <Link href={lp(locale, `/locations/${s}`)} className="inline-flex items-center gap-1.5 text-[16px] font-semibold text-green underline-offset-4 hover:underline">
                      <Icon name="map-pin" size={16} />
                      {label(s)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {city.communities.length > 0 && (
              <p className="mt-5 max-w-[80ch] text-[16px] leading-relaxed text-ink-2">{city.communities.join(" · ")}</p>
            )}
          </Container>
        </Section>
      )}

      <Section>
        <Container narrow>
          <FaqList locale={locale} items={c.faqs} title={tl.faqTitle(name)} />
        </Container>
      </Section>

      {others.length > 0 && (
        <Section tone="surface">
          <Container>
            <LinkList
              title={tl.otherCities(provinceReg.label[locale])}
              columns={3}
              links={others.map((s) => ({ label: label(s), href: lp(locale, `/locations/${s}`) }))}
            />
          </Container>
        </Section>
      )}

      <CtaBand locale={locale} title={tl.ctaTitle(name)} body={tl.ctaBody} track={`city_${city.slug}_cta`} />
    </>
  );
}

function RegionPage({ locale, region }: { locale: Locale; region: RegionEntry }) {
  const t = getDictionary(locale);
  const reg = findLocation(region.slug)!;
  const name = reg.label[locale];
  const c = region.copy[locale];
  const path = `/locations/${region.slug}`;
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.locations, path: lp(locale, "/locations") },
    { name, path: lp(locale, path) },
  ];
  const cities = region.province ? citiesInProvince(region.province) : [];
  const provinces = region.slug === "canada" ? LOCATIONS.filter((l) => l.kind === "province" && l.status === "published") : [];
  const markers: MapMarker[] = cities.map((x) => ({ lat: x.lat, lng: x.lng, label: findLocation(x.slug)!.label[locale] }));
  if (region.province === "QC" || region.slug === "canada") markers.push(facilityMarker(t.location.facilityMarker));

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: c.h1,
            description: c.seo.description,
            path,
            locale,
            serviceType: locale === "fr" ? "Recyclage électronique commercial" : "Commercial electronics recycling",
            areaServed: { type: region.kind === "country" ? "Country" : "State", name },
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={t.common.locations}
        title={c.h1}
        intro={c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
        actions={
          <Button href={lp(locale, "/collection")} size="lg" track={`region_${region.slug}_hero`}>
            {t.common.requestCollection}
          </Button>
        }
        aside={
          markers.length > 0 ? (
            <div className="overflow-hidden rounded-md border border-line bg-paper">
              <div className="h-[300px] w-full sm:h-[340px]">
                <LocationMap center={{ lat: region.lat, lng: region.lng }} zoom={region.zoom} markers={markers} ariaLabel={t.location.mapLabel(name)} />
              </div>
            </div>
          ) : undefined
        }
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{t.region.modelTitle}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.serviceModel}</p>
          </div>
          <div>
            <h2 className="text-[clamp(24px,2.8vw,30px)]">{c.program.title}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-ink-2">{c.program.body}</p>
          </div>
        </Container>
      </Section>

      {cities.length > 0 && (
        <Section tone="surface">
          <Container>
            <LinkList
              title={t.region.citiesTitle(name)}
              columns={3}
              links={cities.map((x) => ({ label: findLocation(x.slug)!.label[locale], href: lp(locale, `/locations/${x.slug}`) }))}
            />
          </Container>
        </Section>
      )}

      {provinces.length > 0 && (
        <Section tone="surface">
          <Container>
            <LinkList
              title={t.region.provincesTitle}
              columns={3}
              links={provinces.map((p) => ({ label: p.label[locale], href: lp(locale, `/locations/${p.slug}`) }))}
            />
          </Container>
        </Section>
      )}

      <Section>
        <Container narrow>
          <FaqList locale={locale} items={c.faqs} title={t.common.faqTitle} />
        </Container>
      </Section>

      <CtaBand locale={locale} title={t.template.ctaTitle} body={t.template.ctaBody} track={`region_${region.slug}_cta`} />
    </>
  );
}

export async function LocationContent({ locale, slug }: { locale: Locale; slug: string }) {
  const reg = findLocation(slug);
  if (!reg || reg.status !== "published") notFound();
  if (reg.kind === "city") {
    const city = await getCity(slug);
    if (!city) notFound();
    const province = await getRegion(PROVINCE_SLUG[city.province]);
    return <CityPage locale={locale} city={city} province={province} />;
  }
  const region = await getRegion(slug);
  if (!region) notFound();
  return <RegionPage locale={locale} region={region} />;
}
