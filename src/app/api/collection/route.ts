import { NextResponse } from "next/server";
import {
  validateCollection,
  validateFiles,
  MAX_FILES,
  MAX_FILE_BYTES,
  type CollectionFormData,
} from "@/lib/collectionForm";
import { contentMatchesExtension, safeFileName } from "@/lib/uploads";
import { sendCollectionEmails, type MailAttachment } from "@/lib/mailer";
import { generateReference } from "@/lib/reference";
import { rateLimited, clientKey } from "@/lib/rateLimit";
import { storeSubmission, emailOutcome } from "@/lib/submissions";
import { getDictionary } from "@/i18n/dictionaries";

export const runtime = "nodejs";

const TEXT_FIELDS = [
  "firstName",
  "lastName",
  "company",
  "email",
  "phone",
  "location",
  "equipmentType",
  "quantity",
  "service",
  "details",
  "material",
  "website",
  "startedAt",
  "locale",
] as const;

/** Bots that post within this many ms of the form rendering are ignored. */
const MIN_FILL_MS = 2500;

function fakeSuccess() {
  // Bots think they succeeded; nothing is sent.
  return NextResponse.json({ ok: true, reference: generateReference() });
}

export async function POST(req: Request) {
  if (rateLimited(clientKey(req, "collection"))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const contentType = req.headers.get("content-type") ?? "";
  let body: Partial<CollectionFormData> & { locale?: string } = {};
  let files: File[] = [];

  try {
    if (contentType.includes("multipart/form-data")) {
      const declared = Number(req.headers.get("content-length") ?? 0);
      if (declared > MAX_FILES * MAX_FILE_BYTES + 256 * 1024) {
        return NextResponse.json({ ok: false, errors: { files: "fileSize" } }, { status: 413 });
      }
      const fd = await req.formData();
      const raw: Record<string, string> = {};
      for (const k of TEXT_FIELDS) {
        const v = fd.get(k);
        if (typeof v === "string") raw[k] = v;
      }
      body = { ...(raw as Partial<CollectionFormData>), consent: fd.get("consent") === "true" };
      files = fd.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0);
    } else {
      // JSON is still accepted (e.g. a page cached before this release).
      body = (await req.json()) as typeof body;
    }
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.trim() !== "") return fakeSuccess();
  const started = Number(body.startedAt);
  if (Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS) return fakeSuccess();

  const errors = validateCollection(body);
  const fileError = validateFiles(files.map((f) => ({ name: f.name, size: f.size })));
  if (fileError) errors.files = fileError;
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const attachments: MailAttachment[] = [];
  for (const [i, f] of files.entries()) {
    const buf = Buffer.from(await f.arrayBuffer());
    if (!contentMatchesExtension(f.name, buf)) {
      return NextResponse.json({ ok: false, errors: { files: "fileType" } }, { status: 400 });
    }
    attachments.push({ filename: safeFileName(f.name, i), content: buf });
  }

  const reference = generateReference();
  const locale = body.locale === "fr" ? "fr" : "en";
  const data: CollectionFormData = {
    firstName: String(body.firstName).trim(),
    lastName: String(body.lastName).trim(),
    company: String(body.company).trim(),
    email: String(body.email).trim(),
    phone: String(body.phone).trim(),
    location: String(body.location).trim(),
    equipmentType: body.equipmentType ?? "",
    quantity: String(body.quantity ?? "").trim(),
    service: body.service ?? "",
    details: String(body.details ?? "").trim(),
    material: String(body.material ?? "").trim(),
    consent: true,
  };

  // Fire-and-forget: the visitor gets a reference immediately while the
  // emails are sent (and the submission stored) in the background.
  const email = emailOutcome(sendCollectionEmails(data, reference, locale, attachments), "collection");
  const f = getDictionary("en").collectionForm;
  const serviceLabel = data.service ? (f.serviceOptions as Record<string, string>)[data.service] ?? data.service : "";
  const equipmentLabel = data.equipmentType ? (f.equipmentOptions as Record<string, string>)[data.equipmentType] ?? data.equipmentType : "";
  void storeSubmission(
    {
      form: "collection",
      reference,
      locale,
      name: `${data.firstName} ${data.lastName}`.trim(),
      company: data.company,
      email: data.email,
      phone: data.phone,
      service: serviceLabel,
      fields: [
        { label: "First name", value: data.firstName },
        { label: "Last name", value: data.lastName },
        { label: "Company", value: data.company },
        { label: "Email", value: data.email },
        { label: "Phone", value: data.phone },
        { label: "Location", value: data.location },
        { label: "Service requested", value: serviceLabel },
        { label: "Equipment type", value: equipmentLabel },
        { label: "Material", value: data.material ?? "" },
        { label: "Approximate quantity", value: data.quantity },
        { label: "Additional details", value: data.details },
      ],
      attachments: attachments.map((a) => a.filename),
    },
    email,
  );

  return NextResponse.json({ ok: true, reference });
}
