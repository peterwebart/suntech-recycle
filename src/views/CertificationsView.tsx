import Image from "next/image";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { FaqList } from "@/components/ui/Faq";
import { PageHero } from "@/components/blocks/PageHero";
import { CheckList } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import type { CertEntry } from "@/content/certifications";
import { getCertifications, getPage } from "@/content/source";
import { breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/* ── Certifications ───────────────────────────────────────────────────── */
function CertDetailsTable({ entry, locale }: { entry: CertEntry; locale: Locale }) {
  const t = getDictionary(locale).cert;
  const d = entry.details;
  const rows: [string, string][] = [];
  if (d.legalEntity) rows.push([locale === "fr" ? "Entité certifiée" : "Certified entity", d.legalEntity]);
  if (entry.copy[locale].issuer) rows.push([t.issuedBy, entry.copy[locale].issuer as string]);
  if (d.certificateNumber) rows.push([t.certificateNo, d.certificateNumber]);
  if (d.scope) rows.push([t.scope, d.scope[locale]]);
  if (d.facility) rows.push([locale === "fr" ? "Site" : "Facility", d.facility]);
  if (d.validUntil) rows.push([t.validUntil, d.validUntil]);
  if (d.r2Appendices?.length) rows.push([locale === "fr" ? "Annexes R2v3" : "R2v3 appendices", d.r2Appendices.join(", ")]);
  if (!rows.length) return null;
  return (
    <dl className="mt-6 grid gap-x-6 border-t border-line text-[15px] sm:grid-cols-[auto_1fr]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="border-b border-line py-2.5 font-semibold text-ink">{k}</dt>
          <dd className="border-b border-line py-2.5 text-ink-2">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export async function CertificationsContent({ locale }: { locale: Locale }) {
  const [CERT_SECTION, CERT_PAGE, CERTIFICATIONS] = await Promise.all([
    getPage("certifications-section"),
    getPage("certifications-page"),
    getCertifications(),
  ]);
  const t = getDictionary(locale);
  const cs = CERT_SECTION[locale];
  const page = CERT_PAGE[locale];
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.certifications, path: lp(locale, "/certifications") },
  ];
  const hasDetails = CERTIFICATIONS.some((c) => c.details.certificateNumber || c.details.scope || c.details.validUntil);

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        eyebrow={cs.subtitle}
        title={page.h1}
        intro={<p>{cs.intro}</p>}
        actions={
          <>
            <Button href={lp(locale, "/collection")} size="lg" track="cert_hero">
              {t.common.requestCollection}
            </Button>
            <Button href={lp(locale, "/contact")} size="lg" variant="secondary">
              {t.common.contact}
            </Button>
          </>
        }
      />
      {CERTIFICATIONS.map((c, i) => {
        const copy = c.copy[locale];
        return (
          <Section key={c.key} tone={i % 2 ? "surface" : "paper"} id={c.key}>
            <Container className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16">
              <div className="flex items-start">
                {c.mark ? (
                  <Image
                    src={c.mark.src}
                    alt={c.mark.alt[locale]}
                    width={Math.round((c.mark.width / c.mark.height) * 160)}
                    height={160}
                    className="h-[160px] w-auto"
                  />
                ) : (
                  <span className="inline-flex h-[120px] min-w-[160px] items-center justify-center rounded-sm border border-line-strong bg-paper px-4 text-[22px] font-semibold text-ink">
                    {copy.short}
                  </span>
                )}
              </div>
              <div className="max-w-[760px]">
                <h2 className="text-[clamp(26px,3.2vw,36px)]">
                  {copy.name}: {copy.subtitle}
                </h2>
                {copy.issuer && (
                  <p className="mt-2 text-[16px] font-semibold text-green">
                    {locale === "fr" ? `Certifiée par ${copy.issuer}` : `Certified by ${copy.issuer}`}
                  </p>
                )}
                <div className="mt-5 grid gap-4 text-[17.5px] leading-relaxed text-ink-2">
                  {copy.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <h3 className="mt-8 text-[20px]">{copy.relevanceTitle}</h3>
                <CheckList items={copy.relevance} className="mt-4" />
                <CertDetailsTable entry={c} locale={locale} />
                <p className="mt-6 text-[15px]">
                  <a href={c.authorityUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-green underline-offset-4 hover:underline">
                    {c.key === "r2v3"
                      ? locale === "fr"
                        ? "Le site de SERI (en anglais)"
                        : "Visit SERI"
                      : locale === "fr"
                        ? `La norme ${copy.name} sur le site de l’ISO`
                        : `${copy.name} on the ISO website`}
                    <Icon name="external" size={15} />
                  </a>
                </p>
              </div>
            </Container>
          </Section>
        );
      })}
      <Section tone="charcoal">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h2 className="text-[clamp(26px,3.2vw,36px)] text-white">{cs.closingTitle}</h2>
            <p className="mt-3 text-[18px] font-semibold text-lime">{cs.closingLine}</p>
          </div>
          <p className="text-[17.5px] leading-relaxed text-white/85">{cs.closingBody}</p>
        </Container>
      </Section>
      {!hasDetails && (
        <Section bordered>
          <Container narrow>
            <h2 className="text-[22px]">{page.detailsTitle}</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-ink-2">{page.detailsNote}</p>
          </Container>
        </Section>
      )}
      <Section tone="surface">
        <Container narrow>
          <FaqList locale={locale} items={page.faqs} title={t.common.faqTitle} id="cert-faq" />
        </Container>
      </Section>
      <CtaBand locale={locale} title={t.template.ctaTitle} body={t.template.ctaBody} track="cert_cta" />
    </>
  );
}
