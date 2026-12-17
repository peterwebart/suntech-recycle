import Image from "next/image";
import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { getPublishedTestimonials } from "@/content/testimonials";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

/** Renders nothing until authorised testimonials are published. */
export function Testimonials({ locale }: { locale: Locale }) {
  const items = getPublishedTestimonials();
  if (!items.length) return null;
  const t = getDictionary(locale).testimonials;
  return (
    <Section>
      <Container>
        <SectionHeading title={t.title} />
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <figure key={it.id} className="border-t-2 border-ink pt-5">
              <blockquote className="text-[17px] leading-relaxed text-ink">“{it.quote[locale]}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-[15px] text-ink-2">
                {it.logo?.approved && (
                  <Image src={it.logo.src} alt="" width={it.logo.width} height={it.logo.height} className="h-8 w-auto" />
                )}
                <span>
                  <span className="block font-semibold text-ink">{it.name}</span>
                  {it.organization}
                  {it.sourceUrl && (
                    <a href={it.sourceUrl} className="ml-2 text-green underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                      {t.sourceLink}
                    </a>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
