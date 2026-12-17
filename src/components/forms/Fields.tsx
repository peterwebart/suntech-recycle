/**
 * Form field primitives shared by the collection and contact forms. Defined
 * at module scope so inputs keep a stable identity across renders.
 */
import type { ReactNode } from "react";

export const inputCls =
  "mt-1.5 w-full rounded-sm border bg-white px-3.5 py-2.5 text-[16px] text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/25";
export const labelCls = "block text-[14.5px] font-semibold text-ink";

export function FieldShell({
  id,
  label,
  required,
  optionalText,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optionalText?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required ? (
          <span className="text-green" aria-hidden="true">
            {" "}
            *
          </span>
        ) : optionalText ? (
          <span className="font-normal text-muted"> ({optionalText})</span>
        ) : null}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 text-[13.5px] text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[14px] font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </div>
  );
}

export function describedBy(id: string, hint?: string, error?: string): string | undefined {
  const ids = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ");
  return ids || undefined;
}

export function TextField({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  autoComplete,
  error,
  optionalText,
  hint,
  maxLength,
  inputMode,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
  optionalText?: string;
  hint?: string;
  maxLength?: number;
  inputMode?: "text" | "email" | "tel";
}) {
  return (
    <FieldShell id={id} label={label} required={required} optionalText={optionalText} hint={hint} error={error}>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        maxLength={maxLength}
        inputMode={inputMode}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy(id, hint, error)}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} ${error ? "border-[#B42318]" : "border-line-strong"}`}
      />
    </FieldShell>
  );
}

/** Honeypot field: invisible to people, tempting to bots. */
export function Honeypot({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden">
      <label htmlFor={id}>Website</label>
      <input id={id} name="website" type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
