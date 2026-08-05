import Link from "next/link";
import { breadcrumbSchema, organizationSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Container, Section, Eyebrow } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon";
import { Shot } from "@/components/ui/Shot";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CertBadge } from "@/components/ui/CertBadge";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { CertTrustPanel } from "@/components/sections/CertTrustPanel";
import { PageCta } from "@/components/sections/PageCta";
import { site, fullAddress } from "@/data/site";
import { getService } from "@/data/services";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";

const roleIcons: IconName[] = ["recycle", "refresh", "chip", "shield", "layers", "file-check"];

export function AboutContent({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale);
  const a = t.about;
  const crumbs = [
    { name: t.breadcrumbs.home, path: lp(locale, "/") },
    { name: t.breadcrumbs.about, path: lp(locale, "/about") },
  ];
  const link = "font-semibold text-green hover:underline";
  const dataService = getService(locale, "secure-data-destruction");
  const itadService = getService(locale, "itad");

  return (
    <>
      <JsonLd data={[organizationSchema(locale), breadcrumbSchema(crumbs)]} />

      <section className="bg-near-black py-[clamp(40px,6vw,72px)] text-white">
        <Container>
          <Breadcrumbs light items={crumbs} />
          <Eyebrow light>{a.eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-[22ch] text-[clamp(30px,5vw,54px)]">{a.h1}</h1>
          <p className="mt-5 max-w-[60ch] text-[clamp(16px,2vw,19px)] text-[#d6e5db]">{a.intro}</p>
          <div className="mt-7">
            <CertBadge variant="dark" size={56} locale={locale} />
          </div>
        </Container>
      </section>

      {/* What we are */}
      <Section tone="light">
        <Container>
          <div data-reveal className="max-w-[64ch]">
            <Eyebrow>{a.rolesEyebrow}</Eyebrow>
            <h2 className="mt-3.5 text-[clamp(24px,3.6vw,36px)]">{a.rolesTitle}</h2>
            <p className="mt-4 text-[18px] text-ink-soft">{a.rolesBody}</p>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {a.roles.map((r, i) => (
              <li
                key={r.title}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 50}ms` } as React.CSSProperties}
                className="rounded-card border border-line bg-paper p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-green/10 text-green">
                  <Icon name={roleIcons[i] ?? "check"} size={22} />
                </span>
                <h3 className="mt-4 text-[18px]">{r.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{r.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Our team — real facility photos */}
      <Section tone="paper">
        <Container>
          <div className="grid items-center gap-[clamp(28px,5vw,60px)] lg:grid-cols-2">
            <div data-reveal>
              <Eyebrow>{a.teamEyebrow}</Eyebrow>
              <h2 className="mt-3.5 text-[clamp(24px,3.4vw,34px)]">{a.teamTitle}</h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-soft">{a.teamBody}</p>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-soft">{a.teamBody2}</p>
              <p className="mt-5 text-[15.5px] leading-relaxed text-ink-soft">
                <Link href={lp(locale, "/services/secure-data-destruction")} className={link}>
                  {dataService?.name}
                </Link>
                {" · "}
                <Link href={lp(locale, "/services/itad")} className={link}>
                  {itadService?.name}
                </Link>
                {" · "}
                <Link href={lp(locale, "/r2v3-certification")} className={link}>
                  {t.common.whatR2v3Means}
                </Link>
              </p>
            </div>
            <div data-reveal className="grid gap-4">
              <Shot
                name="suntech-team-warehouse"
                alt={a.teamImageAlt}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <Shot
                name="suntech-team-data-wiping"
                alt={a.wipeImageAlt}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Our approach */}
      <Section tone="light">
        <Container>
          <div className="grid items-center gap-[clamp(28px,5vw,60px)] lg:grid-cols-2">
            <div data-reveal className="lg:order-2">
              <Shot
                name="suntech-enterprise-industries"
                alt={a.approachImageAlt}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div data-reveal className="lg:order-1">
              <Eyebrow>{a.approachEyebrow}</Eyebrow>
              <h2 className="mt-3.5 text-[clamp(24px,3.4vw,34px)]">{a.approachTitle}</h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-soft">{a.approachBody}</p>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-soft">{a.approachBody2}</p>
              <ul className="mt-5 grid gap-2.5">
                {a.approachPoints.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green/10 text-green">
                      <Icon name="check" size={13} />
                    </span>
                    <span className="text-[15px] text-ink">{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-[12.5px] tracking-[0.04em] text-ink-soft">
                {fullAddress} · {site.phone.display}
              </p>
              <p className="mt-4 text-[15.5px] text-ink-soft">
                <Link href={lp(locale, "/collection")} className={link}>
                  {t.common.requestCollection}
                </Link>
                {" · "}
                <Link href={lp(locale, "/locations")} className={link}>
                  {t.common.seeServiceAreas}
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <CertTrustPanel locale={locale} tone="paper" />
      <WhyChoose locale={locale} tone="light" />
      <PageCta locale={locale} />
    </>
  );
}
