"use client";

import { useEffect, useState } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { COLLECTION_STORAGE_KEY, CONTACT_STORAGE_KEY, type StoredCollection, type StoredContact } from "@/lib/formStorage";

/**
 * Reads the submission back from sessionStorage (set by the form) to show the
 * reference number and a summary. Falls back to ?ref when storage is empty.
 */
export function SubmissionSummary({ locale, kind }: { locale: Locale; kind: "collection" | "contact" }) {
  const t = getDictionary(locale);
  const ty = kind === "contact" ? t.contactThankYou : t.thankYou;
  const [state, setState] = useState<{ ref: string; pairs: [string, string][]; fileCount: number } | null>(null);

  useEffect(() => {
    let reference = new URLSearchParams(window.location.search).get("ref") ?? "";
    let pairs: [string, string][] = [];
    let fileCount = 0;
    try {
      const raw = sessionStorage.getItem(kind === "contact" ? CONTACT_STORAGE_KEY : COLLECTION_STORAGE_KEY);
      if (raw) {
        if (kind === "contact") {
          const s = JSON.parse(raw) as StoredContact;
          const c = t.contactForm;
          reference = s.reference || reference;
          pairs = [
            [c.name, s.data.name],
            [c.email, s.data.email],
            [c.phone, s.data.phone],
            [c.company, s.data.company],
            [c.message, s.data.message],
          ];
        } else {
          const s = JSON.parse(raw) as StoredCollection;
          const f = t.collectionForm;
          reference = s.reference || reference;
          pairs = [
            [`${f.firstName} / ${f.lastName}`, `${s.data.firstName} ${s.data.lastName}`.trim()],
            [f.company, s.data.company],
            [f.email, s.data.email],
            [f.phone, s.data.phone],
            [f.location, s.data.location],
            [f.equipmentType, s.data.equipmentType ? f.equipmentOptions[s.data.equipmentType] : ""],
            [f.quantity, s.data.quantity],
            [f.service, s.data.service ? f.serviceOptions[s.data.service] : ""],
            [f.details, s.data.details],
            [f.files, s.files.join(", ")],
          ];
          fileCount = s.files.length;
        }
      }
    } catch {
      /* storage unavailable or malformed: show the reference only */
    }
    // sessionStorage and the query string only exist in the browser, so this runs once after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ ref: reference, pairs, fileCount });
  }, [kind, t]);

  if (!state) return <div className="min-h-[120px]" aria-hidden="true" />;
  const { ref, pairs, fileCount } = state;

  const visible = pairs.filter(([, v]) => v && v.trim() !== "");
  return (
    <div>
      {ref && (
        <p className="inline-flex flex-wrap items-baseline gap-x-3 rounded-sm border border-line-strong bg-paper px-4 py-3 text-[16px]">
          <span className="text-ink-2">{ty.refLabel}</span>
          <strong className="text-[20px] tracking-wide text-green">{ref}</strong>
        </p>
      )}
      {visible.length > 0 ? (
        <div className="mt-8">
          <h2 className="text-[22px]">{ty.summaryTitle}</h2>
          {fileCount > 0 && <p className="mt-1 text-[15px] text-muted">{ty.filesSent(fileCount)}</p>}
          <dl className="mt-4 grid gap-x-6 border-t border-line text-[15.5px] sm:grid-cols-[auto_1fr]">
            {visible.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="border-b border-line py-2.5 font-semibold text-ink sm:pr-4">{k}</dt>
                <dd className="whitespace-pre-wrap border-b border-line py-2.5 text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : (
        <p className="mt-6 text-[16px] text-ink-2">{ty.noData}</p>
      )}
    </div>
  );
}
