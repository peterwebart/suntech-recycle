import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/Container";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

/**
 * Standard interior-page header: breadcrumbs, optional eyebrow, one H1, intro,
 * actions and an optional right-hand aside (genuine photo or a facts panel).
 */
export function PageHero({
  crumbs,
  breadcrumbLabel,
  eyebrow,
  title,
  intro,
  actions,
  aside,
}: {
  crumbs: Crumb[];
  breadcrumbLabel: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-surface">
      <Container className="py-10 sm:py-12 lg:py-14">
        <Breadcrumbs items={crumbs} label={breadcrumbLabel} />
        <div className={`mt-6 grid gap-10 ${aside ? "lg:grid-cols-[1.15fr_0.85fr] lg:items-start" : ""}`}>
          <div className="max-w-[760px]">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className={`${eyebrow ? "mt-3" : ""} text-[clamp(32px,4.4vw,50px)] leading-[1.1]`}>{title}</h1>
            {intro && <div className="prose-copy mt-5 text-[18px] leading-relaxed text-ink-2">{intro}</div>}
            {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
          </div>
          {aside && <div>{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
