import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Icon } from "@/components/ui/Icon";
import { CertMarks } from "@/components/ui/CertMarks";
import { site, formatAddress } from "@/data/site";
import { SERVICES, MATERIALS, INDUSTRIES, LOCATIONS, HEADLINE_MARKETS, published } from "@/content/registry";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{title}</h2>
      <ul className="mt-4 grid gap-2 text-[15px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-ink-2 hover:text-green hover:underline hover:underline-offset-4">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const f = t.footer;
  const year = new Date().getFullYear();
  const markets = HEADLINE_MARKETS.map((s) => LOCATIONS.find((l) => l.slug === s)!);

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-8 pt-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_2.4fr] xl:gap-14">
          <div>
            <Logo href={lp(locale, "/")} label={t.common.homeLabel} height={64} />
            <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-ink-2">{f.blurb}</p>
            <address className="mt-6 grid gap-2.5 text-[15px] not-italic text-ink-2">
              <span className="flex items-start gap-2.5">
                <Icon name="map-pin" size={18} className="mt-0.5 shrink-0 text-green" />
                {formatAddress(locale)}
              </span>
              <a href={`tel:${site.phone.tel}`} className="flex items-center gap-2.5 font-semibold text-ink hover:text-green">
                <Icon name="phone" size={18} className="shrink-0 text-green" />
                {locale === "fr" ? site.phone.displayFr : site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 break-all hover:text-green">
                <Icon name="mail" size={18} className="shrink-0 text-green" />
                {site.email}
              </a>
              <span className="flex items-start gap-2.5">
                <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-green" />
                <span>
                  {t.common.hoursValue}
                  <br />
                  {t.common.closedWeekends}
                </span>
              </span>
            </address>
          </div>

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_0.9fr]">
            <Column
              title={f.services}
              links={published(SERVICES).map((s) => ({ label: s.label[locale], href: lp(locale, `/services/${s.slug}`) }))}
            />
            <Column
              title={f.materials}
              links={[
                ...published(MATERIALS).map((m) => ({ label: m.label[locale], href: lp(locale, `/materials/${m.slug}`) })),
              ]}
            />
            <div className="grid content-start gap-10">
              <Column
                title={f.industries}
                links={published(INDUSTRIES).map((i) => ({ label: i.label[locale], href: lp(locale, `/industries/${i.slug}`) }))}
              />
            </div>
            <div className="grid content-start gap-10">
              <Column
                title={f.locations}
                links={[
                  ...markets.map((m) => ({ label: m.label[locale], href: lp(locale, `/locations/${m.slug}`) })),
                  { label: t.common.viewAllLocations, href: lp(locale, "/locations") },
                ]}
              />
              <Column
                title={f.company}
                links={[
                  { label: t.common.about, href: lp(locale, "/about") },
                  { label: t.common.certifications, href: lp(locale, "/certifications") },
                  { label: t.common.communityImpact, href: lp(locale, "/community-impact") },
                  { label: "FAQ", href: lp(locale, "/faqs") },
                  { label: "Guides", href: lp(locale, "/guides") },
                  { label: t.common.contact, href: lp(locale, "/contact") },
                  { label: t.common.requestCollection, href: lp(locale, "/collection") },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <h2 className="sr-only">{f.certTitle}</h2>
          <CertMarks locale={locale} size={52} />
          <p className="mt-4 text-[13.5px] text-muted">{f.certLine}</p>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-[13.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. {f.rights}
          </p>
          <p>
            {site.address.locality} ({site.address.region}), {site.address.countryName}
          </p>
        </div>
      </div>
    </footer>
  );
}
