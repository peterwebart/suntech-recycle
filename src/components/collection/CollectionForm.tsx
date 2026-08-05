"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { pushEvent } from "@/lib/analytics";
import { getDictionary } from "@/i18n/dictionaries";
import { type Locale } from "@/i18n/config";
import {
  EMPTY_FORM,
  validateCollection,
  ASSIST_KEYS,
  type CollectionFormData,
  type CollectionErrors,
  type FieldErrorCode,
} from "@/lib/collectionForm";

const inputBase =
  "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-green focus:ring-2 focus:ring-green/20";
const labelCls = "block text-[13px] font-semibold text-ink";

// Module-scope so the input keeps a stable identity across renders (prevents focus loss).
function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
  error,
  optionalText,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
  optionalText?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required ? (
          <span className="text-orange"> *</span>
        ) : optionalText ? (
          <span className="font-normal text-ink-soft"> ({optionalText})</span>
        ) : null}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputBase} ${error ? "border-red-400" : "border-line"}`}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1 text-[12.5px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function CollectionForm({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).collectionForm;
  const router = useRouter();
  const [data, setData] = useState<CollectionFormData>({ ...EMPTY_FORM });
  const [errors, setErrors] = useState<CollectionErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  function msg(code: FieldErrorCode | undefined): string | undefined {
    if (!code) return undefined;
    return code === "email"
      ? t.errEmail
      : code === "phone"
        ? t.errPhone
        : code === "consent"
          ? t.errConsent
          : t.errRequired;
  }

  function set<K extends keyof CollectionFormData>(key: K, value: CollectionFormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validateCollection(data);
    setErrors(v);
    if (Object.keys(v).length > 0) {
      document.getElementById(`cf-${Object.keys(v)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(false);
    try {
      const res = await fetch("/api/collection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      const json: { ok: boolean; reference?: string } = await res.json();
      if (!res.ok || !json.ok || !json.reference) throw new Error("submit");
      pushEvent("generate_lead", {
        form: "collection",
        reference: json.reference,
        locale,
        assist: data.assist,
      });
      try {
        sessionStorage.setItem(
          "suntech_collection",
          JSON.stringify({ reference: json.reference, data, locale }),
        );
      } catch {
        /* sessionStorage may be unavailable; thank-you page falls back to ?ref */
      }
      const thankYou = locale === "fr" ? "/fr/collecte/merci" : "/collection/thank-you";
      router.push(`${thankYou}?ref=${encodeURIComponent(json.reference)}`);
    } catch {
      setSubmitError(true);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      {/* Honeypot (hidden from users, catches bots) */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input
          id="cf-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={data.website ?? ""}
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="cf-firstName" label={t.firstName} required autoComplete="given-name" value={data.firstName} error={msg(errors.firstName)} onChange={(v) => set("firstName", v)} />
        <Field id="cf-lastName" label={t.lastName} required autoComplete="family-name" value={data.lastName} error={msg(errors.lastName)} onChange={(v) => set("lastName", v)} />
      </div>
      <Field id="cf-company" label={t.company} optionalText={t.optional} autoComplete="organization" value={data.company} onChange={(v) => set("company", v)} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="cf-email" label={t.email} type="email" required autoComplete="email" value={data.email} error={msg(errors.email)} onChange={(v) => set("email", v)} />
        <Field id="cf-phone" label={t.phone} type="tel" required autoComplete="tel" value={data.phone} error={msg(errors.phone)} onChange={(v) => set("phone", v)} />
      </div>

      <div>
        <label htmlFor="cf-assist" className={labelCls}>
          {t.assistLabel}
          <span className="text-orange"> *</span>
        </label>
        <select
          id="cf-assist"
          name="assist"
          required
          aria-invalid={errors.assist ? "true" : undefined}
          aria-describedby={errors.assist ? "cf-assist-err" : undefined}
          value={data.assist}
          onChange={(e) => set("assist", e.target.value)}
          className={`${inputBase} ${errors.assist ? "border-red-400" : "border-line"}`}
        >
          <option value="" disabled>
            {t.assistPlaceholder}
          </option>
          {ASSIST_KEYS.map((k) => (
            <option key={k} value={t.assistOptions[k]}>
              {t.assistOptions[k]}
            </option>
          ))}
        </select>
        {errors.assist && (
          <p id="cf-assist-err" className="mt-1 text-[12.5px] text-red-600">
            {msg(errors.assist)}
          </p>
        )}
      </div>

      {/* Optional details */}
      <div className="mt-2 border-t border-line pt-4">
        <p className="font-display text-[15px] font-semibold text-ink">{t.moreTitle}</p>
        <p className="mt-0.5 text-[13px] text-ink-soft">{t.moreHint}</p>
      </div>
      <Field id="cf-businessAddress" label={t.businessAddress} optionalText={t.optional} autoComplete="street-address" value={data.businessAddress} onChange={(v) => set("businessAddress", v)} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="cf-city" label={t.city} optionalText={t.optional} autoComplete="address-level2" value={data.city} onChange={(v) => set("city", v)} />
        <Field id="cf-provinceState" label={t.provinceState} optionalText={t.optional} autoComplete="address-level1" value={data.provinceState} onChange={(v) => set("provinceState", v)} />
        <Field id="cf-postalZip" label={t.postalZip} optionalText={t.optional} autoComplete="postal-code" value={data.postalZip} onChange={(v) => set("postalZip", v)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="cf-numberOfItems" label={t.numberOfItems} optionalText={t.optional} value={data.numberOfItems} onChange={(v) => set("numberOfItems", v)} />
        <Field id="cf-estimatedPickupDate" label={t.estimatedPickupDate} type="date" optionalText={t.optional} value={data.estimatedPickupDate} onChange={(v) => set("estimatedPickupDate", v)} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="cf-preferredCollectionTime" label={t.preferredCollectionTime} optionalText={t.optional} value={data.preferredCollectionTime} onChange={(v) => set("preferredCollectionTime", v)} />
        <Field id="cf-typeOfEquipment" label={t.typeOfEquipment} optionalText={t.optional} value={data.typeOfEquipment} onChange={(v) => set("typeOfEquipment", v)} />
      </div>
      <div>
        <label htmlFor="cf-comments" className={labelCls}>
          {t.comments}
          <span className="font-normal text-ink-soft"> ({t.optional})</span>
        </label>
        <textarea
          id="cf-comments"
          name="comments"
          rows={4}
          value={data.comments}
          onChange={(e) => set("comments", e.target.value)}
          className={`${inputBase} resize-y border-line`}
        />
      </div>

      {/* Consent */}
      <div>
        <label className="flex items-start gap-2.5 text-[14px] text-ink">
          <input
            id="cf-consent"
            name="consent"
            type="checkbox"
            checked={data.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={errors.consent ? "true" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-green focus:ring-green/30"
          />
          <span>{t.consent}</span>
        </label>
        {errors.consent && <p className="mt-1 text-[12.5px] text-red-600">{msg(errors.consent)}</p>}
      </div>

      {submitError && (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
          {t.errSubmit}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-green px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-green-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? t.submitting : t.submit}
        {!submitting && <Icon name="arrow-right" size={16} />}
      </button>
    </form>
  );
}
