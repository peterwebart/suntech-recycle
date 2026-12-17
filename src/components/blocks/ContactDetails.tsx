import { Icon } from "@/components/ui/Icon";
import { site, formatAddress } from "@/data/site";
import { getDictionary } from "@/i18n/dictionaries";
import { type Locale } from "@/i18n/config";

/* ── Shared: contact details block ────────────────────────────────────── */
export function ContactDetails({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const phone = locale === "fr" ? site.phone.displayFr : site.phone.display;
  const row = "flex items-start gap-3 py-3.5 border-b border-line";
  return (
    <dl className="border-t border-line text-[16px]">
      <div className={row}>
        <Icon name="phone" size={20} className="mt-0.5 shrink-0 text-green" />
        <div>
          <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">{t.common.phone}</dt>
          <dd>
            <a href={`tel:${site.phone.tel}`} className="font-semibold text-ink hover:text-green">
              {phone}
            </a>
          </dd>
        </div>
      </div>
      <div className={row}>
        <Icon name="mail" size={20} className="mt-0.5 shrink-0 text-green" />
        <div>
          <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">{t.common.email}</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="font-semibold text-ink hover:text-green">
              {site.email}
            </a>
          </dd>
        </div>
      </div>
      <div className={row}>
        <Icon name="map-pin" size={20} className="mt-0.5 shrink-0 text-green" />
        <div>
          <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">{t.common.facility}</dt>
          <dd className="text-ink">{formatAddress(locale)}</dd>
        </div>
      </div>
      <div className={row}>
        <Icon name="clock" size={20} className="mt-0.5 shrink-0 text-green" />
        <div>
          <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">{t.common.hours}</dt>
          <dd className="text-ink">
            {t.common.hoursValue}
            <span className="block text-[14.5px] text-muted">{t.common.closedWeekends}</span>
          </dd>
        </div>
      </div>
    </dl>
  );
}
