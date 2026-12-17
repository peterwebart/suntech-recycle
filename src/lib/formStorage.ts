/** sessionStorage hand-off between the forms and their thank-you pages. */
import type { Locale } from "@/i18n/config";
import type { CollectionFormData } from "@/lib/collectionForm";
import type { ContactFormData } from "@/lib/contactForm";

export const COLLECTION_STORAGE_KEY = "suntech_collection";
export const CONTACT_STORAGE_KEY = "suntech_contact";

export type StoredCollection = {
  reference: string;
  locale: Locale;
  data: Omit<CollectionFormData, "website" | "startedAt">;
  files: string[];
};

export type StoredContact = {
  reference: string;
  locale: Locale;
  data: Omit<ContactFormData, "website">;
};
