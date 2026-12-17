import { Resend } from "resend";
import type { CollectionFormData } from "./collectionForm";
import type { ContactFormData } from "./contactForm";
import { getDictionary } from "@/i18n/dictionaries";
import { site, fullAddress, formatAddress } from "@/data/site";

const MAIL_TO = process.env.MAIL_TO || site.email;
const MAIL_FROM = process.env.MAIL_FROM || "Suntech Recycle <no-reply@suntechrecycle.com>";
const BRAND = "#3A6B06";

export type MailAttachment = { filename: string; content: Buffer };
type Locale = "en" | "fr";

function client(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[mail] RESEND_API_KEY not set: email skipped.");
    return null;
  }
  return new Resend(key);
}

function esc(s: string): string {
  return s.replace(/[<>&"']/g, (c) =>
    c === "<" ? "&lt;" : c === ">" ? "&gt;" : c === "&" ? "&amp;" : c === '"' ? "&quot;" : "&#39;",
  );
}

function table(pairs: [string, string][]): string {
  const rows = pairs
    .filter(([, v]) => typeof v === "string" && v.trim() !== "")
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:8px 12px;border:1px solid #e2e5e1;background:#f6f7f4;font-weight:600;vertical-align:top;white-space:nowrap">${esc(label)}</td>
          <td style="padding:8px 12px;border:1px solid #e2e5e1;white-space:pre-wrap">${esc(value)}</td>
        </tr>`,
    )
    .join("");
  return `<table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table>`;
}

function contactBlock(locale: Locale): string {
  const phone = locale === "fr" ? site.phone.displayFr : site.phone.display;
  return `
  <h3 style="margin:20px 0 6px;font-size:15px">${locale === "fr" ? "Pour nous joindre" : "Contact us"}</h3>
  <p style="margin:0;color:#4a5159;font-size:14px">${esc(phone)} · ${esc(MAIL_TO)}<br>${esc(locale === "fr" ? formatAddress("fr") : fullAddress)}</p>`;
}

async function send(
  opts: { to: string; subject: string; html: string; replyTo?: string; attachments?: MailAttachment[] },
  tag: string,
): Promise<boolean> {
  const resend = client();
  if (!resend) return false;
  const { data, error } = await resend.emails.send({
    from: MAIL_FROM,
    to: [opts.to],
    subject: opts.subject,
    html: opts.html,
    replyTo: opts.replyTo,
    ...(opts.attachments?.length ? { attachments: opts.attachments } : {}),
  });
  if (error) {
    console.error(`[mail:${tag}] FAILED name=${error.name} message=${error.message}`);
    return false;
  }
  console.log(`[mail:${tag}] sent id=${data?.id}`);
  return true;
}

/* ─────────────────────────── Collection ─────────────────────────── */

function collectionPairs(d: CollectionFormData, locale: Locale, files: string[]): [string, string][] {
  const f = getDictionary(locale).collectionForm;
  return [
    [f.firstName, d.firstName],
    [f.lastName, d.lastName],
    [f.company, d.company],
    [f.email, d.email],
    [f.phone, d.phone],
    [f.location, d.location],
    [f.equipmentType, d.equipmentType ? f.equipmentOptions[d.equipmentType] : ""],
    [f.quantity, d.quantity],
    [f.service, d.service ? f.serviceOptions[d.service] : ""],
    [locale === "fr" ? "Page de matière" : "Material page", d.material],
    [f.details, d.details],
    [f.files, files.join(", ")],
  ];
}

export async function sendCollectionEmails(
  d: CollectionFormData,
  reference: string,
  locale: Locale = "en",
  attachments: MailAttachment[] = [],
): Promise<{ sent: boolean }> {
  const fr = locale === "fr";
  const names = attachments.map((a) => a.filename);

  const adminHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2328;max-width:640px">
  <h2 style="color:${BRAND};margin:0 0 4px">New collection request</h2>
  <p style="margin:0 0 16px;color:#4a5159">Reference <strong>${esc(reference)}</strong> · Form language: ${fr ? "French" : "English"}</p>
  ${table(collectionPairs(d, "en", names))}
  <p style="margin:16px 0 0;font-size:12px;color:#5f6770">
    Sent from suntechrecycle.com. Reply to this email to reach the requester directly.${names.length ? " Attachments are included with this email." : ""}
  </p>
</div>`;

  const customerHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2328;max-width:640px">
  <h2 style="color:${BRAND};margin:0 0 12px">
    ${fr ? "Merci pour votre demande de collecte" : "Thank you for your collection request"}
  </h2>
  <p style="margin:0 0 12px;color:#4a5159">${fr ? `Bonjour ${esc(d.firstName)},` : `Hi ${esc(d.firstName)},`}</p>
  <p style="margin:0 0 16px;color:#4a5159">
    ${
      fr
        ? "Nous avons bien reçu votre demande. Un membre de notre équipe communiquera avec vous en un jour ouvrable."
        : "We have received your request. A member of our team will contact you within one business day."
    }
  </p>
  <p style="margin:0 0 16px;font-size:15px">
    ${fr ? "Votre numéro de référence :" : "Your reference number:"}
    <strong style="color:${BRAND}">${esc(reference)}</strong>
  </p>
  <h3 style="margin:0 0 8px;font-size:15px">${fr ? "Renseignements transmis" : "Details submitted"}</h3>
  ${table(collectionPairs(d, locale, names))}
  ${contactBlock(locale)}
</div>`;

  // Admin notification: Reply-To is the requester; uploaded files attached.
  const sent = await send(
    {
      to: MAIL_TO,
      subject: `New collection request: ${reference}${d.company ? ` (${d.company})` : ""}`,
      html: adminHtml,
      replyTo: d.email,
      attachments,
    },
    "collection-admin",
  );

  // Confirmation to the requester: Reply-To is the Suntech inbox; no attachments.
  if (d.email) {
    await send(
      {
        to: d.email,
        subject: fr ? `Votre demande de collecte Suntech Recycle : ${reference}` : `Your Suntech Recycle collection request: ${reference}`,
        html: customerHtml,
        replyTo: MAIL_TO,
      },
      "collection-customer",
    );
  }

  return { sent };
}

/* ─────────────────────────── Contact ─────────────────────────────── */

export async function sendContactEmail(
  d: ContactFormData,
  reference: string,
  locale: Locale = "en",
): Promise<{ sent: boolean }> {
  const fr = locale === "fr";
  const c = getDictionary(locale).contactForm;

  const adminHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2328;max-width:640px">
  <h2 style="color:${BRAND};margin:0 0 4px">New contact enquiry</h2>
  <p style="margin:0 0 16px;color:#4a5159">Reference <strong>${esc(reference)}</strong> · Form language: ${fr ? "French" : "English"}</p>
  ${table([
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Company", d.company],
    ["Message", d.message],
  ])}
  <p style="margin:16px 0 0;font-size:12px;color:#5f6770">
    Sent from suntechrecycle.com. Reply to this email to reach the sender directly.
  </p>
</div>`;

  const customerHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#1f2328;max-width:640px">
  <h2 style="color:${BRAND};margin:0 0 12px">
    ${fr ? "Merci de nous avoir écrit" : "Thank you for your message"}
  </h2>
  <p style="margin:0 0 12px;color:#4a5159">${fr ? `Bonjour ${esc(d.name)},` : `Hi ${esc(d.name)},`}</p>
  <p style="margin:0 0 16px;color:#4a5159">
    ${fr ? "Nous avons bien reçu votre message et vous répondrons en un jour ouvrable." : "We have received your message and will reply within one business day."}
  </p>
  <p style="margin:0 0 16px;font-size:15px">
    ${fr ? "Référence :" : "Reference:"}
    <strong style="color:${BRAND}">${esc(reference)}</strong>
  </p>
  ${table([
    [c.name, d.name],
    [c.company, d.company],
    [c.phone, d.phone],
    [c.message, d.message],
  ])}
  ${contactBlock(locale)}
</div>`;

  const sent = await send(
    { to: MAIL_TO, subject: `New contact enquiry: ${reference}`, html: adminHtml, replyTo: d.email },
    "contact-admin",
  );

  if (d.email) {
    await send(
      {
        to: d.email,
        subject: fr ? `Nous avons bien reçu votre message : ${reference}` : `We received your message: ${reference}`,
        html: customerHtml,
        replyTo: MAIL_TO,
      },
      "contact-customer",
    );
  }

  return { sent };
}
