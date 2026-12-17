import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { FaqList } from "@/components/ui/Faq";
import { CheckList, Steps } from "@/components/blocks/Lists";
import { CollectionForm } from "@/components/collection/CollectionForm";
import { getPage } from "@/content/source";
import { MATERIALS, published } from "@/content/registry";
import { breadcrumbSchema } from "@/lib/seo";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";
import { ContactDetails } from "@/components/blocks/ContactDetails";

/* ── Collection request ───────────────────────────────────────────────── */
export async function CollectionContent({ locale }: { locale: Locale }) {
  const COLLECTION = await getPage("collection-page");
  const t = getDictionary(locale);
  const c = COLLECTION[locale];
  const crumbs = [
    { name: t.common.home, path: lp(locale, "/") },
    { name: t.common.collection, path: lp(locale, "/collection") },
  ];
  const materials = Object.fromEntries(published(MATERIALS).map((m) => [m.slug, m.label[locale]]));
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <section className="border-b border-line bg-surface">
        <Container className="py-10 sm:py-12">
          <nav aria-label={t.common.breadcrumb} className="text-[14px] text-muted">
            <Link href={lp(locale, "/")} className="hover:text-green hover:underline">
              {t.common.home}
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span aria-current="page" className="text-ink">
              {t.common.collection}
            </span>
          </nav>
          <div className="mt-6 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8">
            <div className="lg:col-start-1 lg:row-start-1">
              <h1 className="text-[clamp(32px,4.4vw,50px)] leading-[1.1]">{c.h1}</h1>
              <p className="mt-5 text-[18px] leading-relaxed text-ink-2">{c.intro}</p>
            </div>
            <div className="rounded-md border border-line bg-paper p-5 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <h2 className="text-[24px]">{locale === "fr" ? "Formulaire de demande" : "Request form"}</h2>
              <p className="mt-2 text-[16px] text-ink-2">{t.collectionForm.intro}</p>
              <div className="mt-6">
                <CollectionForm locale={locale} materials={materials} />
              </div>
            </div>
            <div className="lg:col-start-1 lg:row-start-2">
              <CheckList items={c.points} />
              <div className="mt-8">
                <ContactDetails locale={locale} />
              </div>
            </div>
          </div>
        </Container>
      </section>
      <Section>
        <Container>
          <SectionHeading title={c.nextTitle} />
          <div className="mt-10">
            <Steps items={c.next} />
          </div>
        </Container>
      </Section>
      <Section tone="surface">
        <Container narrow>
          <FaqList locale={locale} items={c.faqs} title={t.common.faqTitle} id="collection-faq" />
        </Container>
      </Section>
    </>
  );
}
