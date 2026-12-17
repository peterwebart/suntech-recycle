import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { ArrowLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { PageHero } from "@/components/blocks/PageHero";
import { CtaBand } from "@/components/blocks/CtaBand";
import { getPage } from "@/content/source";
import { breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/* ── Community impact ─────────────────────────────────────────────────── */
export async function CommunityContent({ locale }: { locale: Locale }) {
  const COMMUNITY = await getPage("community");
  const t = getDictionary(locale);
  const c = COMMUNITY[locale];
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.communityImpact, path: lp(locale, "/community-impact") },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero crumbs={crumbs} breadcrumbLabel={t.common.breadcrumb} title={c.h1} intro={<p>{c.intro}</p>} />
      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <SectionHeading title={c.storyTitle} />
            <div className="mt-5 grid gap-4 text-[17.5px] leading-relaxed text-ink-2">
              {c.storyBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Photo mediaKey="community-team" locale={locale} caption className="mt-8" sizes="(max-width: 1024px) 100vw, 640px" />
          </div>
          <Photo mediaKey="donation-letter" locale={locale} caption className="lg:max-w-[420px] lg:justify-self-end" sizes="(max-width: 1024px) 100vw, 420px" />
        </Container>
      </Section>
      <Section tone="surface">
        <Container narrow>
          <SectionHeading title={c.recyclingTitle} />
          <div className="mt-5 grid gap-4 text-[17.5px] leading-relaxed text-ink-2">
            {c.recyclingBody.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href={lp(locale, "/certifications")}>{t.template.viewCertifications}</ArrowLink>
            <ArrowLink href={lp(locale, "/locations/montreal")}>{locale === "fr" ? "Recyclage électronique à Montréal" : "Electronics recycling in Montreal"}</ArrowLink>
          </div>
        </Container>
      </Section>
      <CtaBand locale={locale} title={c.ctaTitle} body={c.ctaBody} track="community_cta" />
    </>
  );
}
