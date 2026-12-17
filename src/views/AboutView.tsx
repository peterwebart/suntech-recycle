import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { Button, ArrowLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { FaqList } from "@/components/ui/Faq";
import { CertMarks } from "@/components/ui/CertMarks";
import { PageHero } from "@/components/blocks/PageHero";
import { Points } from "@/components/blocks/Lists";
import { CtaBand } from "@/components/blocks/CtaBand";
import { getPage } from "@/content/source";
import { breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/* ── About ────────────────────────────────────────────────────────────── */
export async function AboutContent({ locale }: { locale: Locale }) {
  const ABOUT = await getPage("about");
  const t = getDictionary(locale);
  const a = ABOUT[locale];
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.about, path: lp(locale, "/about") },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        crumbs={crumbs}
        breadcrumbLabel={t.common.breadcrumb}
        title={a.h1}
        intro={<p>{a.intro}</p>}
        actions={
          <>
            <Button href={lp(locale, "/collection")} size="lg" track="about_hero">
              {t.common.requestCollection}
            </Button>
            <Button href={lp(locale, "/services")} size="lg" variant="secondary">
              {t.common.exploreServices}
            </Button>
          </>
        }
        aside={<Photo mediaKey="team-warehouse" locale={locale} priority caption sizes="(max-width: 1024px) 100vw, 480px" />}
      />
      <Section>
        <Container>
          <SectionHeading title={a.activitiesTitle} />
          <div className="mt-8">
            <Points items={a.activities} columns={2} />
          </div>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <ArrowLink href={lp(locale, "/services")}>{t.common.viewAllServices}</ArrowLink>
            <ArrowLink href={lp(locale, "/materials")}>{t.common.weBuyScrap}</ArrowLink>
          </div>
        </Container>
      </Section>
      <Section tone="surface">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <SectionHeading title={a.facilityTitle} />
            <div className="mt-5 grid gap-4 text-[17px] leading-relaxed text-ink-2">
              {a.facilityBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <Photo mediaKey="forklift-loading" locale={locale} caption sizes="(max-width: 1024px) 100vw, 560px" />
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading title={a.approachTitle} />
          <div className="mt-10">
            <Points items={a.approach} columns={2} />
          </div>
        </Container>
      </Section>
      <Section tone="surface">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading title={a.certTitle} intro={<p>{a.certBody}</p>} />
            <div className="mt-6">
              <CertMarks locale={locale} />
            </div>
          </div>
          <div>
            <SectionHeading title={a.areaTitle} intro={<p>{a.areaBody}</p>} />
            <ArrowLink href={lp(locale, "/locations")} className="mt-5">
              {t.common.viewAllLocations}
            </ArrowLink>
            <h2 className="mt-10 text-[22px]">{a.communityTitle}</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{a.communityBody}</p>
            <ArrowLink href={lp(locale, "/community-impact")} className="mt-4">
              {t.common.communityImpact}
            </ArrowLink>
          </div>
        </Container>
      </Section>
      <Section>
        <Container narrow>
          <FaqList locale={locale} items={a.faqs} title={t.common.faqTitle} id="about-faq" />
        </Container>
      </Section>
      <CtaBand locale={locale} title={a.ctaTitle} body={a.ctaBody} track="about_cta" />
    </>
  );
}
