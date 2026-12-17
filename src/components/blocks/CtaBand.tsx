import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

/** Closing conversion band used at the end of interior pages. */
export function CtaBand({
  locale,
  title,
  body,
  primaryLabel,
  primaryHref,
  secondary,
  track = "cta_band",
}: {
  locale: Locale;
  title: string;
  body: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondary?: { label: string; href: string };
  track?: string;
}) {
  const t = getDictionary(locale);
  const phone = locale === "fr" ? site.phone.displayFr : site.phone.display;
  return (
    <section className="bg-charcoal text-white">
      <Container className="grid gap-8 py-14 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-16">
        <div>
          <h2 className="text-[clamp(26px,3.2vw,36px)] text-white">{title}</h2>
          <p className="mt-4 max-w-[60ch] text-[17.5px] leading-relaxed text-white/80">{body}</p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <div className="flex flex-wrap gap-3">
            <Button href={primaryHref ?? lp(locale, "/collection")} size="lg" variant="light" track={track}>
              {primaryLabel ?? t.common.requestCollection}
            </Button>
            {secondary && (
              <Button href={secondary.href} size="lg" variant="outline-light">
                {secondary.label}
              </Button>
            )}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15.5px] text-white/85">
            <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 font-semibold text-white hover:text-lime">
              <Icon name="phone" size={18} className="text-lime" />
              {phone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-lime">
              <Icon name="mail" size={18} className="text-lime" />
              {site.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
