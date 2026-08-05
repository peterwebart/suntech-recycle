import { breadcrumbSchema, localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertBadge } from "@/components/ui/CertBadge";
import { LocationMap, type MapMarker } from "@/components/map/LocationMap";
import { ContactForm } from "@/components/contact/ContactForm";
import { site, fullAddress } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

const mapsQuery = encodeURIComponent(fullAddress);
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export function ContactContent({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale);
  const tc = t.common;
  const cc = t.contact;
  const cf = t.contactForm;
  const crumbs = [
    { name: t.breadcrumbs.home, path: lp(locale, "/") },
    { name: t.breadcrumbs.contact, path: lp(locale, "/contact") },
  ];
  const markers: MapMarker[] = [
    { lat: site.geo.lat, lng: site.geo.lng, label: `${site.name} — Facility`, primary: true },
  ];

  return (
    <>
      <JsonLd data={[localBusinessSchema(locale), breadcrumbSchema(crumbs)]} />

      <section className="bg-near-black py-[clamp(36px,5vw,64px)] text-white">
        <Container>
          <Breadcrumbs light items={crumbs} />
          <Eyebrow light>{cc.eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-[20ch] text-[clamp(32px,5vw,52px)]">{cc.h1}</h1>
          <p className="mt-5 max-w-[56ch] text-[clamp(16px,2vw,19px)] text-[#d6e5db]">{cc.intro}</p>
          <div className="mt-7">
            <CertBadge variant="dark" size={50} locale={locale} />
          </div>
        </Container>
      </section>

      <Section tone="light">
        <Container>
          <div className="grid gap-[clamp(28px,4vw,52px)] lg:grid-cols-2">
            {/* Form */}
            <div data-reveal className="order-1 rounded-xl2 border border-line bg-white p-6 shadow-[0_24px_48px_-32px_rgba(0,0,0,0.35)] sm:p-8">
              <h2 className="text-[clamp(21px,2.8vw,28px)]">{cf.title}</h2>
              <p className="mt-1.5 text-[14.5px] text-ink-soft">{cf.intro}</p>
              <div className="mt-5">
                <ContactForm locale={locale} />
              </div>
            </div>

            {/* Details + map */}
            <div data-reveal className="order-2">
              <h2 className="text-[clamp(21px,2.8vw,28px)]">{cc.getInTouch}</h2>
              <ul className="mt-6 grid gap-5">
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green/10 text-green">
                    <Icon name="map-pin" size={20} />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{tc.facility}</span>
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-[16.5px] font-medium text-ink transition-colors hover:text-green">
                      {fullAddress}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green/10 text-green">
                    <Icon name="phone" size={18} />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{cc.phone}</span>
                    <a href={`tel:${site.phone.tel}`} className="mt-1 block text-[16.5px] font-medium text-ink transition-colors hover:text-green">
                      {site.phone.display}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green/10 text-green">
                    <Icon name="mail" size={18} />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{cc.email}</span>
                    <a href={`mailto:${site.email}`} className="mt-1 block break-all text-[16.5px] font-medium text-ink transition-colors hover:text-green">
                      {site.email}
                    </a>
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green/10 text-green">
                    <Icon name="clock" size={18} />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">{cc.hours}</span>
                    {site.hours.map((h) => (
                      <span key={h.days} className="mt-1 block text-[16.5px] font-medium text-ink">
                        {h.days}: {h.time}
                      </span>
                    ))}
                  </span>
                </li>
              </ul>

              <div className="mt-7 overflow-hidden rounded-card border border-line bg-paper">
                <div className="h-[clamp(260px,32vw,360px)] w-full">
                  <LocationMap
                    center={{ lat: site.geo.lat, lng: site.geo.lng }}
                    zoom={14}
                    markers={markers}
                    ariaLabel={`Map showing the SunTech Recycle facility at ${fullAddress}`}
                  />
                </div>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border-t border-line px-5 py-3.5 text-[14px] font-semibold text-green transition-colors hover:bg-light">
                  <Icon name="map-pin" size={16} />
                  {tc.getDirections}
                  <Icon name="arrow-up-right" size={15} className="ml-auto" />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
