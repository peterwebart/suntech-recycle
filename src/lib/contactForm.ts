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

export type ContactFieldError = "required" | "email" | "consent";
export type ContactErrors = Partial<Record<keyof ContactFormData, ContactFieldError>>;

export function validateContact(d: Partial<ContactFormData>): ContactErrors {
  const e: ContactErrors = {};
  if (!d.name?.trim()) e.name = "required";
  if (!d.email?.trim()) e.email = "required";
  else if (!EMAIL_RE.test(d.email.trim())) e.email = "email";
  if (!d.message?.trim()) e.message = "required";
  if (!d.consent) e.consent = "consent";
  return e;
}
