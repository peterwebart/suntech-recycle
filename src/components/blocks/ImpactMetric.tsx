import { Container, Section, SectionHeading } from "@/components/ui/Container";
import { getPublishableImpact, IMPACT_METHODOLOGY } from "@/content/impact";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

/** Renders nothing until verified data is approved for publication. */
export function ImpactMetric({ locale }: { locale: Locale }) {
  const data = getPublishableImpact();
  if (!data) return null;
  const t = getDictionary(locale).impact;
  const fmt = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { maximumFractionDigits: 0 });
  const dfmt = new Intl.DateTimeFormat(locale === "fr" ? "fr-CA" : "en-CA", { year: "numeric", month: "long" });
  return (
    <Section tone="tint">
      <Container>
        <SectionHeading title={t.title} />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <p className="text-[clamp(44px,6vw,64px)] font-semibold leading-none text-green">{fmt.format(data.tonnesCO2e)}</p>
            <p className="mt-2 text-[17px] text-ink">{t.unit}</p>
            <p className="mt-4 text-[15px] text-muted">
              {t.period}: {dfmt.format(new Date(data.periodStart))} – {dfmt.format(new Date(data.periodEnd))}
            </p>
            <p className="mt-2 inline-block rounded-sm border border-line-strong px-2 py-0.5 text-[13px] font-semibold text-ink-2">
              {data.verified ? `${t.verified}: ${data.verification?.body}` : t.estimated}
            </p>
          </div>
          <details className="rounded-md border border-line bg-paper p-5">
            <summary className="cursor-pointer text-[16px] font-semibold text-ink">{t.methodology}</summary>
            <div className="mt-3 grid gap-3 text-[15px] leading-relaxed text-ink-2">
              {IMPACT_METHODOLOGY[locale].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </details>
        </div>
      </Container>
    </Section>
  );
}
