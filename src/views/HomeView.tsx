import Image from "next/image";
import Link from "next/link";
import { Container, Section, SectionHeading, Eyebrow } from "@/components/ui/Container";
import { Button, ArrowLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { FaqList } from "@/components/ui/Faq";
import { Points } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { ImpactMetric } from "@/components/blocks/ImpactMetric";
import { Testimonials } from "@/components/blocks/Testimonials";
import type { HOME } from "@/content/pages/home";
import { getCertifications, getPage } from "@/content/source";
import { SERVICES, MATERIALS, HEADLINE_MARKETS, PROVINCE_SLUG, findLocation, published } from "@/content/registry";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/** Genuine photo per core service. Data destruction has no genuine photo yet. */
const CORE: { slug: keyof (typeof HOME)["en"]["coreServices"]; media: string | null }[] = [
  { slug: "electronics-recycling", media: "team-warehouse" },
  { slug: "itad", media: "team-workstation" },
  { slug: "secure-data-destruction", media: null },
  { slug: "material-recovery", media: "forklift-loading" },
];

const FEATURED_SCRAP = ["scrap-motherboards", "scrap-ram", "scrap-cpus", "computer-circuit-boards", "server-scrap", "hard-drive-ssd-scrap"];

export async function HomeContent({ locale }: { locale: Locale }) {
  const [home, CERT_SECTION, CERTIFICATIONS] = await Promise.all([
    getPage("home"),
    getPage("certifications-section"),
    getCertifications(),
  ]);
  const t = getDictionary(locale);
  const h = home[locale];
  const cs = CERT_SECTION[locale];
  const phone = locale === "fr" ? site.phone.displayFr : site.phone.display;
  const label = (slug: string) => SERVICES.find((s) => s.slug === slug)?.label[locale] ?? slug;
  const scrap = published(MATERIALS).filter((m) => FEATURED_SCRAP.includes(m.slug));

  return (
    <>
      {/* 1. Hero */}
      <section className="border-b border-line bg-paper">
        <Container className="grid gap-10 py-12 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-green">{t.common.certifiedLine}</p>
            <h1 className="mt-4 text-[clamp(36px,5.2vw,60px)] leading-[1.06] tracking-[-0.02em]">{h.heroTitle}</h1>
            <p className="mt-6 max-w-[56ch] text-[clamp(17px,1.6vw,19.5px)] leading-relaxed text-ink-2">{h.heroBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={lp(locale, "/collection")} size="lg" track="home_hero_pickup">
                {h.heroPrimary}
              </Button>
              <Button href={lp(locale, "/services")} size="lg" variant="secondary">
                {h.heroSecondary}
              </Button>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 text-[16px] font-semibold text-green">
              <Icon name="check" size={18} />
              {t.common.freeCollection}
            </p>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15.5px] text-ink-2">
              <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-green">
                <Icon name="phone" size={18} className="text-green" />
                {phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <Icon name="map-pin" size={18} className="text-green" />
                {site.address.locality}, {locale === "fr" ? "Québec" : "Quebec"}
              </span>
            </p>
          </div>
          <Photo mediaKey="pallet-collection" locale={locale} priority sizes="(max-width: 1024px) 100vw, 560px" aspect="4/3" />
        </Container>
      </section>

      {/* 2. Core services */}
      <Section>
        <Container>
          <SectionHeading title={h.servicesTitle} intro={<p>{h.servicesIntro}</p>} />
          <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {CORE.map(({ slug, media }) => {
              const href = lp(locale, `/services/${slug}`);
              return (
                <li key={slug} className="flex flex-col">
                  <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
                    {media ? (
                      <Photo mediaKey={media} locale={locale} aspect="3/2" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px" />
                    ) : (
                      <div className="flex aspect-[3/2] flex-col justify-end rounded-md bg-charcoal p-5 text-white">
                        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-lime">{t.common.certifiedLine}</p>
                        <p className="mt-2 text-[19px] font-semibold leading-snug">
                          {locale === "fr" ? "Certificat de destruction des disques durs, remis gratuitement" : "Certificate of destruction for hard drives, at no charge"}
                        </p>
                      </div>
                    )}
                  </Link>
                  <h3 className="mt-5 text-[21px]">
                    <Link href={href} className="hover:text-green">
                      {label(slug)}
                    </Link>
                  </h3>
                  <p className="mt-2 flex-1 text-[16px] leading-relaxed text-ink-2">{h.coreServices[slug]}</p>
                  <ArrowLink href={href} className="mt-4">
                    {t.common.learnMore}
                    <span className="sr-only">: {label(slug)}</span>
                  </ArrowLink>
                </li>
              );
            })}
          </ul>
          <div className="mt-12 border-t border-line pt-6">
            <ArrowLink href={lp(locale, "/services")}>{t.common.viewAllServices}</ArrowLink>
          </div>
        </Container>
      </Section>

      {/* We buy electronic scrap */}
      <Section tone="tint" className="!py-12 sm:!py-14">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow>{t.nav.scrap}</Eyebrow>
            <h2 className="mt-3 text-[clamp(26px,3.2vw,36px)]">{h.scrapTitle}</h2>
            <p className="mt-4 max-w-[54ch] text-[17px] leading-relaxed text-ink-2">{h.scrapBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={`${lp(locale, "/collection")}?service=scrap`} track="home_scrap_quote">
                {t.common.requestScrapQuote}
              </Button>
              <Button href={lp(locale, "/materials")} variant="secondary">
                {h.scrapCta}
              </Button>
            </div>
          </div>
          <ul className="grid gap-x-8 border-t border-green/25 sm:grid-cols-2">
            {scrap.map((m) => (
              <li key={m.slug} className="border-b border-green/25">
                <Link href={lp(locale, `/materials/${m.slug}`)} className="group flex items-center justify-between gap-4 py-3.5">
                  <span className="text-[16.5px] font-semibold text-ink group-hover:text-green">{m.label[locale]}</span>
                  <Icon name="arrow-right" size={18} className="shrink-0 text-green" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 3. Serving businesses across Canada */}
      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
          <div>
            <SectionHeading title={h.locationsTitle} intro={<p>{h.locationsIntro}</p>} />
            <p className="mt-5 text-[15px] text-muted">{h.locationsNote}</p>
            <ArrowLink href={lp(locale, "/locations")} className="mt-6">
              {t.common.viewAllLocations}
            </ArrowLink>
          </div>
          <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2">
            {HEADLINE_MARKETS.map((slug) => {
              const loc = findLocation(slug);
              if (!loc) return null;
              const prov = loc.province ? findLocation(PROVINCE_SLUG[loc.province]) : undefined;
              return (
                <li key={slug} className="border-b border-line sm:odd:pr-6 sm:even:pl-6">
                  <Link href={lp(locale, `/locations/${slug}`)} className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block text-[18px] font-semibold text-ink group-hover:text-green">{loc.label[locale]}</span>
                      {prov && <span className="block text-[14.5px] text-muted">{prov.label[locale]}</span>}
                    </span>
                    <Icon name="arrow-right" size={18} className="shrink-0 text-green" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* 4. Certified. Accountable. Responsible. */}
      <Section tone="surface" aria-labelledby="home-cert">
        <Container>
          <SectionHeading id="home-cert" title={cs.title} intro={<p>{cs.intro}</p>} eyebrow={cs.subtitle} />
          <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {CERTIFICATIONS.map((c) => {
              const copy = c.copy[locale];
              return (
                <li key={c.key} className="border-t-2 border-ink pt-5">
                  <div className="inline-flex h-[88px] min-w-[88px] items-center justify-center rounded-sm border border-line bg-white p-1.5">
                    {c.mark ? (
                      <Image
                        src={c.mark.src}
                        alt={c.mark.alt[locale]}
                        width={Math.round((c.mark.width / c.mark.height) * 74)}
                        height={74}
                        className="h-[74px] w-auto"
                      />
                    ) : (
                      <span className="px-2 text-[15px] font-semibold text-ink">{copy.short}</span>
                    )}
                  </div>
                  <h3 className="mt-5 text-[20px]">
                    {copy.name}: {copy.subtitle}
                  </h3>
                  {copy.issuer && (
                    <p className="mt-1 text-[14.5px] font-semibold text-green">
                      {locale === "fr" ? `Certifiée par ${copy.issuer}` : `Certified by ${copy.issuer}`}
                    </p>
                  )}
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{copy.summary}</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[20px] font-semibold text-ink">{cs.closingTitle}</p>
              <p className="mt-1 text-[16px] text-ink-2">{cs.closingLine}</p>
            </div>
            <Button href={lp(locale, "/certifications")} variant="secondary">
              {h.certCta}
            </Button>
          </div>
        </Container>
      </Section>

      {/* 5. Why Suntech */}
      <Section>
        <Container>
          <SectionHeading title={h.whyTitle} intro={<p>{h.whyIntro}</p>} />
          <div className="mt-10">
            <Points items={h.why} />
          </div>
        </Container>
      </Section>

      {/* 6. Environmental impact: renders nothing until approved data exists */}
      <ImpactMetric locale={locale} />

      {/* 7. Real operations and community (genuine media only) */}
      <Section tone="surface">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
          <Photo mediaKey="community-team" locale={locale} caption sizes="(max-width: 1024px) 100vw, 620px" />
          <div>
            <SectionHeading title={h.communityTitle} intro={<p>{h.communityBody}</p>} />
            <ArrowLink href={lp(locale, "/community-impact")} className="mt-6">
              {h.communityCta}
            </ArrowLink>
          </div>
        </Container>
      </Section>

      {/* 8. Testimonials: renders nothing until authorised testimonials exist */}
      <Testimonials locale={locale} />

      <Section>
        <Container narrow>
          <FaqList locale={locale} items={h.faqs} title={t.common.faqTitle} id="home-faq" />
        </Container>
      </Section>

      {/* 9. Final call to action */}
      <CtaBand locale={locale} title={h.finalTitle} body={h.finalBody} primaryLabel={h.finalCta} track="home_final_cta" />
    </>
  );
}
