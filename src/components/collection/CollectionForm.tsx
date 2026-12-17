"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { FieldShell, TextField, Honeypot, inputCls, describedBy } from "@/components/forms/Fields";
import { pushEvent } from "@/lib/analytics";
import { getDictionary } from "@/i18n/dictionaries";
import { lp, type Locale } from "@/i18n/config";
import {
  EMPTY_FORM,
  EQUIPMENT_KEYS,
  SERVICE_KEYS,
  MAX_LEN,
  FILE_ACCEPT,
  validateCollection,
  validateFiles,
  type CollectionFormData,
  type CollectionErrors,
  type FieldErrorCode,
  type EquipmentKey,
  type ServiceKey,
} from "@/lib/collectionForm";
import { COLLECTION_STORAGE_KEY, type StoredCollection } from "@/lib/formStorage";


function formatSize(bytes: number, locale: Locale): string {
  const mb = bytes / (1024 * 1024);
  const n = new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", { maximumFractionDigits: 1 });
  return mb >= 1 ? `${n.format(mb)} ${locale === "fr" ? "Mo" : "MB"}` : `${n.format(bytes / 1024)} ${locale === "fr" ? "Ko" : "KB"}`;
}

export function CollectionForm({ locale, materials }: { locale: Locale; materials: Record<string, string> }) {
  const t = getDictionary(locale).collectionForm;
  const router = useRouter();
  const [data, setData] = useState<CollectionFormData>({ ...EMPTY_FORM });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<CollectionErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const startedAt = useRef<number>(0);
  const fileInput = useRef<HTMLInputElement>(null);

  // Prefill from links such as /collection?service=scrap&material=scrap-ram.
  useEffect(() => {
    startedAt.current = Date.now();
    const q = new URLSearchParams(window.location.search);
    const service = q.get("service");
    const material = q.get("material");
    // The query string only exists in the browser, so the prefill runs once after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setData((d) => ({
      ...d,
      ...(service && SERVICE_KEYS.includes(service as ServiceKey) ? { service: service as ServiceKey } : {}),
      ...(material && materials[material] ? { material, equipmentType: "scrap" as EquipmentKey, service: "scrap" as ServiceKey } : {}),
    }));
  }, [materials]);

  function msg(code: FieldErrorCode | undefined): string | undefined {
    if (!code) return undefined;
    const map: Record<FieldErrorCode, string> = {
      required: t.errRequired,
      email: t.errEmail,
      phone: t.errPhone,
      consent: t.errConsent,
      length: t.errLength,
      fileType: t.errFileType,
      fileSize: t.errFileSize,
      fileCount: t.errFileCount,
    };
    return map[code];
  }

  function set<K extends keyof CollectionFormData>(key: K, value: CollectionFormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function addFiles(list: FileList | null) {
    if (!list?.length) return;
    const next = [...files, ...Array.from(list)];
    const err = validateFiles(next.map((f) => ({ name: f.name, size: f.size })));
    if (err) {
      setErrors((e) => ({ ...e, files: err }));
    } else {
      setFiles(next);
      setErrors((e) => ({ ...e, files: undefined }));
    }
    if (fileInput.current) fileInput.current.value = "";
  }

  function removeFile(i: number) {
    setFiles((f) => f.filter((_, j) => j !== i));
    setErrors((e) => ({ ...e, files: undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validateCollection(data);
    const fe = validateFiles(files.map((f) => ({ name: f.name, size: f.size })));
    if (fe) v.files = fe;
    setErrors(v);
    const first = Object.keys(v)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(false);
    try {
      const fd = new FormData();
      for (const [k, val] of Object.entries(data)) {
        if (k === "consent") continue;
        fd.append(k, String(val ?? ""));
      }
      fd.append("consent", data.consent ? "true" : "false");
      fd.append("startedAt", String(startedAt.current));
      fd.append("locale", locale);
      for (const f of files) fd.append("files", f, f.name);

      const res = await fetch("/api/collection", { method: "POST", body: fd });
      const json: { ok: boolean; reference?: string; errors?: CollectionErrors } = await res.json().catch(() => ({ ok: false }));
      if (res.status === 400 && json.errors) {
        setErrors(json.errors);
        setSubmitting(false);
        const k = Object.keys(json.errors)[0];
        if (k) document.getElementById(`cf-${k}`)?.focus();
        return;
      }
      if (!res.ok || !json.ok || !json.reference) throw new Error("submit");

      pushEvent("generate_lead", {
        form: "collection",
        reference: json.reference,
        locale,
        service: data.service,
        equipment_type: data.equipmentType,
        material: data.material || undefined,
        attachments: files.length,
      });
      try {
        const { website: _w, startedAt: _s, ...rest } = data;
        const stored: StoredCollection = { reference: json.reference, locale, data: rest, files: files.map((f) => f.name) };
        sessionStorage.setItem(COLLECTION_STORAGE_KEY, JSON.stringify(stored));
      } catch {
        /* sessionStorage unavailable: the thank-you page falls back to ?ref */
      }
      router.push(`${lp(locale, "/collection/thank-you")}?ref=${encodeURIComponent(json.reference)}`);
    } catch {
      setSubmitError(true);
      setSubmitting(false);
    }
  }

  const selectCls = (err?: string) => `${inputCls} ${err ? "border-[#B42318]" : "border-line-strong"} appearance-none bg-[length:16px] bg-[right_12px_center] bg-no-repeat pr-10`;
  const chevron = {
    backgroundImage:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234A5159' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
  };

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-describedby="cf-required-note">
      <Honeypot id="cf-website" value={data.website ?? ""} onChange={(v) => set("website", v)} />
      <p id="cf-required-note" className="text-[13.5px] text-muted">
        <span className="text-green">*</span> {locale === "fr" ? "Champ obligatoire" : "Required field"}
      </p>

      <fieldset className="grid gap-5">
        <legend className="mb-1 text-[17px] font-semibold text-ink">{t.sectionContact}</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="cf-firstName" name="firstName" label={t.firstName} required autoComplete="given-name" maxLength={MAX_LEN.firstName} value={data.firstName} error={msg(errors.firstName)} onChange={(v) => set("firstName", v)} />
          <TextField id="cf-lastName" name="lastName" label={t.lastName} required autoComplete="family-name" maxLength={MAX_LEN.lastName} value={data.lastName} error={msg(errors.lastName)} onChange={(v) => set("lastName", v)} />
        </div>
        <TextField id="cf-company" name="company" label={t.company} required autoComplete="organization" maxLength={MAX_LEN.company} value={data.company} error={msg(errors.company)} onChange={(v) => set("company", v)} />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField id="cf-email" name="email" label={t.email} type="email" inputMode="email" required autoComplete="email" maxLength={MAX_LEN.email} value={data.email} error={msg(errors.email)} onChange={(v) => set("email", v)} />
          <TextField id="cf-phone" name="phone" label={t.phone} type="tel" inputMode="tel" required autoComplete="tel" maxLength={MAX_LEN.phone} value={data.phone} error={msg(errors.phone)} onChange={(v) => set("phone", v)} />
        </div>
      </fieldset>

      <hr className="border-line" />

      <fieldset className="grid gap-5">
        <legend className="mb-1 text-[17px] font-semibold text-ink">{t.sectionEquipment}</legend>

        {data.material && materials[data.material] && (
          <p className="flex flex-wrap items-center gap-3 rounded-sm border border-green/30 bg-green-tint px-3.5 py-2.5 text-[15px] text-ink">
            <span>
              {t.materialLabel}: <strong>{materials[data.material]}</strong>
            </span>
            <button type="button" onClick={() => set("material", "")} className="text-[14px] font-semibold text-green underline underline-offset-4">
              {t.removeMaterial}
            </button>
          </p>
        )}

        <TextField id="cf-location" name="location" label={t.location} hint={t.locationHint} required autoComplete="address-level2" maxLength={MAX_LEN.location} value={data.location} error={msg(errors.location)} onChange={(v) => set("location", v)} />

        <div className="grid gap-5 sm:grid-cols-2">
          <FieldShell id="cf-equipmentType" label={t.equipmentType} required error={msg(errors.equipmentType)}>
            <select
              id="cf-equipmentType"
              name="equipmentType"
              required
              aria-invalid={errors.equipmentType ? "true" : undefined}
              aria-describedby={describedBy("cf-equipmentType", undefined, msg(errors.equipmentType))}
              value={data.equipmentType}
              onChange={(e) => set("equipmentType", e.target.value as EquipmentKey)}
              className={selectCls(msg(errors.equipmentType))}
              style={chevron}
            >
              <option value="" disabled>
                {t.equipmentPlaceholder}
              </option>
              {EQUIPMENT_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t.equipmentOptions[k]}
                </option>
              ))}
            </select>
          </FieldShell>
          <FieldShell id="cf-service" label={t.service} required error={msg(errors.service)}>
            <select
              id="cf-service"
              name="service"
              required
              aria-invalid={errors.service ? "true" : undefined}
              aria-describedby={describedBy("cf-service", undefined, msg(errors.service))}
              value={data.service}
              onChange={(e) => set("service", e.target.value as ServiceKey)}
              className={selectCls(msg(errors.service))}
              style={chevron}
            >
              <option value="" disabled>
                {t.servicePlaceholder}
              </option>
              {SERVICE_KEYS.map((k) => (
                <option key={k} value={k}>
                  {t.serviceOptions[k]}
                </option>
              ))}
            </select>
          </FieldShell>
        </div>

        <TextField id="cf-quantity" name="quantity" label={t.quantity} hint={t.quantityHint} optionalText={t.optional} maxLength={MAX_LEN.quantity} value={data.quantity} error={msg(errors.quantity)} onChange={(v) => set("quantity", v)} />

        <FieldShell id="cf-details" label={t.details} hint={t.detailsHint} optionalText={t.optional} error={msg(errors.details)}>
          <textarea
            id="cf-details"
            name="details"
            rows={4}
            maxLength={MAX_LEN.details}
            aria-invalid={errors.details ? "true" : undefined}
            aria-describedby={describedBy("cf-details", t.detailsHint, msg(errors.details))}
            value={data.details}
            onChange={(e) => set("details", e.target.value)}
            className={`${inputCls} resize-y ${errors.details ? "border-[#B42318]" : "border-line-strong"}`}
          />
        </FieldShell>

        <FieldShell id="cf-files" label={t.files} hint={t.filesHint} optionalText={t.optional} error={msg(errors.files)}>
          <div className="mt-2">
            <label
              htmlFor="cf-files"
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-ink/70 bg-paper px-4 py-2.5 text-[15px] font-semibold text-ink hover:bg-surface"
            >
              <Icon name="paperclip" size={18} />
              {locale === "fr" ? "Choisir des fichiers" : "Choose files"}
            </label>
            <input
              ref={fileInput}
              id="cf-files"
              name="files"
              type="file"
              multiple
              accept={FILE_ACCEPT}
              aria-describedby={describedBy("cf-files", t.filesHint, msg(errors.files))}
              onChange={(e) => addFiles(e.target.files)}
              className="sr-only"
            />
          </div>
          {files.length > 0 && (
            <ul className="mt-3 grid gap-2">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-sm border border-line bg-surface px-3 py-2 text-[14.5px]">
                  <span className="min-w-0 truncate text-ink">
                    {f.name} <span className="text-muted">· {formatSize(f.size, locale)}</span>
                  </span>
                  <button type="button" onClick={() => removeFile(i)} className="shrink-0 font-semibold text-green underline underline-offset-4">
                    {t.filesRemove}
                    <span className="sr-only">: {f.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </FieldShell>
      </fieldset>

      <div>
        <label className="flex items-start gap-3 text-[15px] text-ink">
          <input
            id="cf-consent"
            name="consent"
            type="checkbox"
            checked={data.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? "cf-consent-err" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#3A6B06]"
          />
          <span>
            {t.consent}
            <span className="text-green" aria-hidden="true">
              {" "}
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p id="cf-consent-err" className="mt-1.5 text-[14px] font-medium text-[#B42318]">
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
