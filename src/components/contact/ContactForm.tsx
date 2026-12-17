"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { FieldShell, TextField, Honeypot, inputCls, describedBy } from "@/components/forms/Fields";
import { pushEvent } from "@/lib/analytics";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";
import {
  EMPTY_CONTACT,
  validateContact,
  type ContactFormData,
  type ContactErrors,
  type ContactFieldError,
} from "@/lib/contactForm";
import { CONTACT_STORAGE_KEY, type StoredContact } from "@/lib/formStorage";


export function ContactForm({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contactForm;
  const router = useRouter();
  const [data, setData] = useState<ContactFormData>({ ...EMPTY_CONTACT });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function msg(code: ContactFieldError | undefined): string | undefined {
    if (!code) return undefined;
    return { required: t.errRequired, email: t.errEmail, consent: t.errConsent, length: t.errLength }[code];
  }

  function set<K extends keyof ContactFormData>(key: K, value: ContactFormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validateContact(data);
    setErrors(v);
    const first = Object.keys(v)[0];
    if (first) {
      document.getElementById(`ct-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale, startedAt: String(startedAt.current) }),
      });
      const json: { ok: boolean; reference?: string; errors?: ContactErrors } = await res.json().catch(() => ({ ok: false }));
      if (res.status === 400 && json.errors) {
        setErrors(json.errors);
        setSubmitting(false);
        return;
      }
      if (!res.ok || !json.ok || !json.reference) throw new Error("submit");
      pushEvent("generate_lead", { form: "contact", reference: json.reference, locale });
      try {
        const { website: _w, ...rest } = data;
        const stored: StoredContact = { reference: json.reference, locale, data: rest };
        sessionStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(stored));
      } catch {
        /* sessionStorage unavailable: the thank-you page falls back to ?ref */
      }
      router.push(`${lp(locale, "/contact/thank-you")}?ref=${encodeURIComponent(json.reference)}`);
    } catch {
      setSubmitError(true);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5">
      <Honeypot id="ct-website" value={data.website ?? ""} onChange={(v) => set("website", v)} />
      <TextField id="ct-name" name="name" label={t.name} required autoComplete="name" maxLength={150} value={data.name} error={msg(errors.name)} onChange={(v) => set("name", v)} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="ct-email" name="email" label={t.email} type="email" inputMode="email" required autoComplete="email" maxLength={200} value={data.email} error={msg(errors.email)} onChange={(v) => set("email", v)} />
        <TextField id="ct-phone" name="phone" label={t.phone} type="tel" inputMode="tel" optionalText={t.optional} autoComplete="tel" maxLength={40} value={data.phone} error={msg(errors.phone)} onChange={(v) => set("phone", v)} />
      </div>
      <TextField id="ct-company" name="company" label={t.company} optionalText={t.optional} autoComplete="organization" maxLength={150} value={data.company} error={msg(errors.company)} onChange={(v) => set("company", v)} />
      <FieldShell id="ct-message" label={t.message} required error={msg(errors.message)}>
        <textarea
          id="ct-message"
          name="message"
          rows={6}
          maxLength={5000}
          required
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={describedBy("ct-message", undefined, msg(errors.message))}
          value={data.message}
          onChange={(e) => set("message", e.target.value)}
          className={`${inputCls} resize-y ${errors.message ? "border-[#B42318]" : "border-line-strong"}`}
        />
      </FieldShell>
      <div>
        <label className="flex items-start gap-3 text-[15px] text-ink">
          <input
            id="ct-consent"
            name="consent"
            type="checkbox"
            checked={data.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? "ct-consent-err" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#3A6B06]"
          />
          <span>{t.consent}</span>
        </label>
        {errors.consent && (
          <p id="ct-consent-err" className="mt-1.5 text-[14px] font-medium text-[#B42318]">
            {msg(errors.consent)}
          </p>
        )}
      </div>
      {submitError && (
        <p role="alert" className="rounded-sm border border-[#B42318]/40 bg-[#FEF3F2] px-4 py-3 text-[14.5px] text-[#B42318]">
          {t.errSubmit}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 rounded-sm border border-green bg-green px-6 py-3.5 text-[16px] font-semibold text-white transition-colors hover:border-green-dark hover:bg-green-dark disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitting ? t.submitting : t.submit}
        {!submitting && <Icon name="arrow-right" size={18} />}
      </button>
    </form>
  );
}
