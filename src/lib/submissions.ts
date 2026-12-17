/**
 * Stores form submissions in the CMS (Submissions collection) when the
 * database is configured. Storage is best-effort and never blocks or fails a
 * submission: the email to the team remains the primary notification.
 */
import type { CollectionSlug } from "payload";
import { cmsConfigured } from "@/cms/env";

export type SubmissionRecord = {
  form: "collection" | "contact";
  reference: string;
  locale: "en" | "fr";
  name: string;
  company?: string;
  email: string;
  phone?: string;
  service?: string;
  fields: { label: string; value: string }[];
  attachments?: string[];
};

type EmailOutcome = "sent" | "not-sent" | "failed";

export async function storeSubmission(record: SubmissionRecord, email: Promise<EmailOutcome>): Promise<void> {
  if (!cmsConfigured()) {
    await email;
    return;
  }
  try {
    const [{ getPayload }, { default: config }] = await Promise.all([import("payload"), import("@payload-config")]);
    const payload = await getPayload({ config });
    const doc = await payload.create({
      collection: "submissions" as CollectionSlug,
      data: {
        ...record,
        fields: record.fields.filter((f) => f.value.trim() !== ""),
        attachments: (record.attachments ?? []).map((name) => ({ name })),
        status: "new",
        emailStatus: "pending",
      } as never,
    });
    const outcome = await email;
    await payload.update({ collection: "submissions" as CollectionSlug, id: doc.id, data: { emailStatus: outcome } as never });
  } catch (err) {
    console.error("[submissions] could not store submission", record.reference, err);
  }
}

/** Wraps the email promise so it reports an outcome instead of throwing. */
export function emailOutcome(p: Promise<{ sent: boolean }>, tag: string): Promise<EmailOutcome> {
  return p
    .then((r) => (r.sent ? ("sent" as const) : ("not-sent" as const)))
    .catch((err) => {
      console.error(`[${tag}] email error`, err);
      return "failed" as const;
    });
}
