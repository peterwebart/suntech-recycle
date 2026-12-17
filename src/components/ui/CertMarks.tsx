import Image from "next/image";
import Link from "next/link";
import { CERTIFICATIONS } from "@/content/certifications";
import { lp, type Locale } from "@/i18n/config";

/**
 * Compact row of the three certifications. Official marks are shown where
 * Suntech has supplied them; otherwise the standard is named in text. Marks
 * are never recreated.
 */
export function CertMarks({ locale, size = 56, linked = true }: { locale: Locale; size?: number; linked?: boolean }) {
  const row = (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">
      {CERTIFICATIONS.map((c) => {
        const copy = c.copy[locale];
        return (
          <li key={c.key} className="flex items-center gap-2.5">
            {c.mark ? (
              <Image
                src={c.mark.src}
                alt={c.mark.alt[locale]}
                width={Math.round((c.mark.width / c.mark.height) * size)}
                height={size}
                style={{ height: size, width: "auto" }}
              />
            ) : (
              <span
                className="inline-flex items-center justify-center rounded-sm border border-line-strong px-2 text-center text-[12px] font-semibold leading-tight text-ink"
                style={{ height: size, minWidth: size }}
              >
                {copy.short}
              </span>
            )}
            <span className="text-[13px] leading-snug text-ink-2">
              <span className="block font-semibold text-ink">{copy.name}</span>
              {copy.issuer ? `${copy.subtitle} · ${copy.issuer}` : copy.subtitle}
            </span>
          </li>
        );
      })}
    </ul>
  );
  if (!linked) return row;
  return (
    <Link href={lp(locale, "/certifications")} className="block rounded-sm hover:opacity-90">
      {row}
    </Link>
  );
}
