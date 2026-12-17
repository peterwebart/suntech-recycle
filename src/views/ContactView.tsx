import { JsonLd } from "@/components/JsonLd";
import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/Faq";
import { PageHero } from "@/components/blocks/PageHero";
import { LocationMap } from "@/components/map/LocationMap";
import { ContactForm } from "@/components/contact/ContactForm";
import { getPage } from "@/content/source";
import { site } from "@/data/site";
import { breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";
import { ContactDetails } from "@/components/blocks/ContactDetails";

/* ── Contact ──────────────────────────────────────────────────────────── */
export async function ContactContent({ locale }: { locale: Locale }) {
  const CONTACT = await getPage("contact");
  const t = getDictionary(locale);
  const c = CONTACT[locale];
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.contact, path: lp(locale, "/contact") },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero crumbs={crumbs} breadcrumbLabel={t.common.breadcrumb} title={c.h1} intro={<p>{c.intro}</p>} />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="text-[24px]">{c.detailsTitle}</h2>
            <div className="mt-5">
              <ContactDetails locale={locale} />
            </div>
            <div className="mt-8 rounded-md border border-line bg-surface p-5">
              <p className="text-[16px] leading-relaxed text-ink-2">{c.collectionPrompt}</p>
              <Button href={lp(locale, "/collection")} className="mt-4" track="contact_to_collection">
                {t.common.requestCollection}
              </Button>
            </div>
            <div className="mt-8 h-[280px] overflow-hidden rounded-md border border-line">
              <LocationMap
                center={{ lat: site.geo.lat, lng: site.geo.lng }}
                zoom={13}
                markers={[{ lat: site.geo.lat, lng: site.geo.lng, label: t.location.facilityMarker, primary: true }]}
                ariaLabel={t.location.mapLabel("Longueuil")}
              />
            </div>
          </div>
          <div>
            <h2 className="text-[24px]">{t.contactForm.title}</h2>
            <p className="mt-2 text-[16px] text-ink-2">{t.contactForm.intro}</p>
            <div className="mt-6">
              <ContactForm locale={locale} />
            </div>
          </div>
        </Container>
      </Section>
      <Section tone="surface">
        <Container narrow>
          <FaqList locale={locale} items={c.faqs} title={t.common.faqTitle} id="contact-faq" />
        </Container>
      </Section>
    </>
  );
}
