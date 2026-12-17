import Link from "next/link";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SubmissionSummary } from "@/components/thankyou/SubmissionSummary";
import { CORE_SERVICES, SERVICES } from "@/content/registry";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/* ── Thank-you pages (collection and contact) ─────────────────────────── */
export function ThankYouContent({ locale, kind }: { locale: Locale; kind: "collection" | "contact" }) {
  const t = getDictionary(locale);
  const ty = kind === "contact" ? t.contactThankYou : t.thankYou;
  const phone = locale === "fr" ? site.phone.displayFr : site.phone.display;
  return (
    <Section tone="surface" className="min-h-[60vh]">
      <Container className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <Eyebrow>{ty.eyebrow}</Eyebrow>
          <h1 className="mt-3 text-[clamp(32px,4.4vw,48px)] leading-[1.1]">{ty.h1}</h1>
          <p className="mt-4 max-w-[60ch] text-[18px] leading-relaxed text-ink-2">{ty.confirm}</p>
          <div className="mt-8">
            <SubmissionSummary locale={locale} kind={kind} />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={lp(locale, "/")} variant="secondary">
              {ty.btnHome}
            </Button>
            <Button href={lp(locale, kind === "contact" ? "/contact" : "/collection")} variant="secondary">
              {ty.btnAnother}
            </Button>
          </div>
        </div>
        <aside className="grid content-start gap-8">
          <div className="border-t-2 border-ink pt-4">
            <h2 className="text-[20px]">{ty.nextTitle}</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{ty.nextBody}</p>
          </div>
          <div className="border-t-2 border-ink pt-4">
            <h2 className="text-[20px]">{ty.contactTitle}</h2>
            <p className="mt-3 grid gap-2 text-[16px]">
              <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-green">
                <Icon name="phone" size={18} className="text-green" />
                {phone}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-ink hover:text-green">
                <Icon name="mail" size={18} className="text-green" />
                {site.email}
              </a>
            </p>
          </div>
        </aside>
      </Container>
    </Section>
  );
}

/* ── 404 ──────────────────────────────────────────────────────────────── */
export function NotFoundContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const links = [
    ...CORE_SERVICES.map((slug) => ({ href: lp(locale, `/services/${slug}`), label: SERVICES.find((s) => s.slug === slug)?.label[locale] ?? slug })),
    { href: lp(locale, "/materials"), label: t.common.weBuyScrap },
    { href: lp(locale, "/locations"), label: t.common.locations },
    { href: lp(locale, "/certifications"), label: t.common.certifications },
  ];
  return (
    <Section className="min-h-[60vh]">
      <Container narrow>
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-3 text-[clamp(32px,4.4vw,48px)] leading-[1.1]">{t.notFound.h1}</h1>
        <p className="mt-4 text-[18px] leading-relaxed text-ink-2">{t.notFound.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={lp(locale, "/")}>{t.common.home}</Button>
          <Button href={lp(locale, "/collection")} variant="secondary">
            {t.common.requestCollection}
          </Button>
        </div>
        <ul className="mt-12 grid gap-x-8 border-t border-line sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.href} className="border-b border-line">
              <Link href={l.href} className="group flex items-center justify-between gap-4 py-3.5">
                <span className="text-[16px] font-semibold text-ink group-hover:text-green">{l.label}</span>
                <Icon name="arrow-right" size={18} className="shrink-0 text-green" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
