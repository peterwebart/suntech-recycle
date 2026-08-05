"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { pushEvent } from "@/lib/analytics";
import { getDictionary } from "@/i18n/dictionaries";
import { type Locale } from "@/i18n/config";
import {
  EMPTY_CONTACT,
  validateContact,
  type ContactFormData,
  type ContactErrors,
  type ContactFieldError,
} from "@/lib/contactForm";

const inputBase =
  "mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-green focus:ring-2 focus:ring-green/20";

export function ContactForm({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).contactForm;
  const router = useRouter();
  const [data, setData] = useState<ContactFormData>({ ...EMPTY_CONTACT });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  function msg(code: ContactFieldError): string {
    return code === "email" ? t.errEmail : code === "consent" ? t.errConsent : t.errRequired;
  }
  function set<K extends keyof ContactFormData>(key: K, value: ContactFormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validateContact(data);
    setErrors(v);
    if (Object.keys(v).length > 0) {
      document.getElementById(`ct-${Object.keys(v)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      const json: { ok: boolean; reference?: string } = await res.json();
      if (!res.ok || !json.ok || !json.reference) throw new Error("submit");
      pushEvent("generate_lead", {
        form: "contact",
        reference: json.reference,
        locale,
      });
      try {
        sessionStorage.setItem(
          "suntech_contact",
          JSON.stringify({ reference: json.reference, data, locale }),
        );
      } catch {
        /* sessionStorage may be unavailable; thank-you page falls back to ?ref */
      }
      const thankYou = locale === "fr" ? "/fr/contact/merci" : "/contact/thank-you";
      router.push(`${thankYou}?ref=${encodeURIComponent(json.reference)}`);
    } catch {
      setSubmitError(true);
      setSubmitting(false);
    }
  }

  const labelCls = "block text-[13px] font-semibold text-ink";
  const optional = <span className="font-normal text-ink-soft"> ({t.optional})</span>;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="ct-website">Website</label>
        <input
          id="ct-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={data.website ?? ""}
          onChange={(e) => set("website", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="ct-name" className={labelCls}>
          {t.name}
          <span className="text-orange"> *</span>
        </label>
        <input
          id="ct-name"
          type="text"
          autoComplete="name"
          value={data.name}
          aria-invalid={errors.name ? "true" : undefined}
          onChange={(e) => set("name", e.target.value)}
          className={`${inputBase} ${errors.name ? "border-red-400" : "border-line"}`}
        />
        {errors.name && <p className="mt-1 text-[12.5px] text-red-600">{msg(errors.name)}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-email" className={labelCls}>
            {t.email}
            <span className="text-orange"> *</span>
          </label>
          <input
            id="ct-email"
            type="email"
            autoComplete="email"
            value={data.email}
            aria-invalid={errors.email ? "true" : undefined}
            onChange={(e) => set("email", e.target.value)}
            className={`${inputBase} ${errors.email ? "border-red-400" : "border-line"}`}
          />
          {errors.email && <p className="mt-1 text-[12.5px] text-red-600">{msg(errors.email)}</p>}
        </div>
        <div>
          <label htmlFor="ct-phone" className={labelCls}>
            {t.phone}
            {optional}
          </label>
          <input
            id="ct-phone"
            type="tel"
            autoComplete="tel"
            value={data.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={`${inputBase} border-line`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="ct-company" className={labelCls}>
          {t.company}
          {optional}
        </label>
        <input
          id="ct-company"
          type="text"
          autoComplete="organization"
          value={data.company}
          onChange={(e) => set("company", e.target.value)}
          className={`${inputBase} border-line`}
        />
      </div>

      <div>
        <label htmlFor="ct-message" className={labelCls}>
          {t.message}
          <span className="text-orange"> *</span>
        </label>
        <textarea
          id="ct-message"
          rows={5}
          value={data.message}
          aria-invalid={errors.message ? "true" : undefined}
          onChange={(e) => set("message", e.target.value)}
          className={`${inputBase} resize-y ${errors.message ? "border-red-400" : "border-line"}`}
        />
        {errors.message && <p className="mt-1 text-[12.5px] text-red-600">{msg(errors.message)}</p>}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-[14px] text-ink">
          <input
            id="ct-consent"
            type="checkbox"
            checked={data.consent}
            aria-invalid={errors.consent ? "true" : undefined}
            onChange={(e) => set("consent", e.target.checked)}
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
