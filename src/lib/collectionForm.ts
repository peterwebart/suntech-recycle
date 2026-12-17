/**
 * Collection request: shared field definitions and validation, used by the
 * client form and the API route so both apply exactly the same rules.
 */
export const EQUIPMENT_KEYS = ["computers", "servers", "drives", "scrap", "office", "mixed", "other"] as const;
export const SERVICE_KEYS = ["collection", "destruction", "itad", "decommissioning", "scrap", "other"] as const;
export type EquipmentKey = (typeof EQUIPMENT_KEYS)[number];
export type ServiceKey = (typeof SERVICE_KEYS)[number];

export type CollectionFormData = {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  equipmentType: EquipmentKey | "";
  quantity: string;
  service: ServiceKey | "";
  details: string;
  /** Material page the visitor came from (/collection?service=scrap&material=…). */
  material: string;
  consent: boolean;
  /** Honeypot: must stay empty. */
  website?: string;
  /** Epoch ms when the form was rendered (simple bot timing check). */
  startedAt?: string;
};

export const EMPTY_FORM: CollectionFormData = {
  firstName: "",
  lastName: "",
  company: "",
  email: "",
  phone: "",
  location: "",
  equipmentType: "",
  quantity: "",
  service: "",
  details: "",
  material: "",
  consent: false,
  website: "",
};

/** Maximum lengths, enforced on both sides. */
export const MAX_LEN: Partial<Record<keyof CollectionFormData, number>> = {
  firstName: 100,
  lastName: 100,
  company: 150,
  email: 200,
  phone: 40,
  location: 150,
  quantity: 150,
  details: 4000,
  material: 80,
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_RE = /^[+()\-\s.\d]{7,}$/;

export type FieldErrorCode = "required" | "email" | "phone" | "consent" | "length" | "fileType" | "fileSize" | "fileCount";
export type CollectionErrors = Partial<Record<keyof CollectionFormData | "files", FieldErrorCode>>;

export function validateCollection(d: Partial<CollectionFormData>): CollectionErrors {
  const e: CollectionErrors = {};
  const req = ["firstName", "lastName", "company", "email", "phone", "location"] as const;
  for (const k of req) if (!String(d[k] ?? "").trim()) e[k] = "required";
  if (!e.email && !EMAIL_RE.test(String(d.email).trim())) e.email = "email";
  if (!e.phone && !PHONE_RE.test(String(d.phone).trim())) e.phone = "phone";
  if (!EQUIPMENT_KEYS.includes(d.equipmentType as EquipmentKey)) e.equipmentType = "required";
  if (!SERVICE_KEYS.includes(d.service as ServiceKey)) e.service = "required";
  for (const [k, max] of Object.entries(MAX_LEN) as [keyof CollectionFormData, number][]) {
    if (!e[k] && String(d[k] ?? "").length > max) e[k] = "length";
  }
  if (d.consent !== true) e.consent = "consent";
  return e;
}

/* ── Attachments ─────────────────────────────────────────────────────── */
export const MAX_FILES = 3;
export const MAX_FILE_BYTES = 8 * 1024 * 1024;
export const FILE_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "heic", "heif", "pdf", "csv", "xls", "xlsx"] as const;
export const FILE_ACCEPT = ".jpg,.jpeg,.png,.webp,.heic,.heif,.pdf,.csv,.xls,.xlsx";

export function fileExtension(name: string): string {
  const i = name.lastIndexOf(".");
  return i === -1 ? "" : name.slice(i + 1).toLowerCase();
}

/** Client-side and first-pass server check (name and size only). */
export function validateFiles(files: { name: string; size: number }[]): FieldErrorCode | undefined {
  if (files.length > MAX_FILES) return "fileCount";
  for (const f of files) {
    if (!(FILE_EXTENSIONS as readonly string[]).includes(fileExtension(f.name))) return "fileType";
    if (f.size > MAX_FILE_BYTES || f.size === 0) return "fileSize";
  }
  return undefined;
}
