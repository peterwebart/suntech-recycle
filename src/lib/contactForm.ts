export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  website?: string;
};

export const EMPTY_CONTACT: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  consent: false,
  website: "",
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFieldError = "required" | "email" | "consent" | "length";

const MAX_LEN: Partial<Record<keyof ContactFormData, number>> = { name: 150, email: 200, phone: 40, company: 150, message: 5000 };
export type ContactErrors = Partial<Record<keyof ContactFormData, ContactFieldError>>;

export function validateContact(d: Partial<ContactFormData>): ContactErrors {
  const e: ContactErrors = {};
  if (!d.name?.trim()) e.name = "required";
  if (!d.email?.trim()) e.email = "required";
  else if (!EMAIL_RE.test(d.email.trim())) e.email = "email";
  if (!d.message?.trim()) e.message = "required";
  for (const [k, max] of Object.entries(MAX_LEN) as [keyof ContactFormData, number][]) {
    if (!e[k] && String(d[k] ?? "").length > max) e[k] = "length";
  }
  if (d.consent !== true) e.consent = "consent";
  return e;
}
