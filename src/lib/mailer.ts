import { Resend } from "resend";
import type { CollectionFormData } from "./collectionForm";
import type { ContactFormData } from "./contactForm";

const MAIL_TO   = process.env.MAIL_TO   || "nick@suntechrecycle.com";
const MAIL_FROM = process.env.MAIL_FROM || "SunTech Recycle <no-reply@suntechrecycle.com>";
const PHONE   = "(514) 808-4061";
const ADDRESS = "2193 Rue de la Métropole, Longueuil, QC J4G 1S5";

function client(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn("[mail] RESEND_API_KEY not set — email skipped. Add it in Coolify.");
    return null;
  }
  return new Resend(key);
}

function esc(s: string): string {
  return s.replace(/[<>&]/g, (c) => (c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&amp;"));
}

function table(pairs: [string, string][]): string {
  const rows = pairs
    .filter(([, v]) => typeof v === "string" && v.trim() !== "")
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:8px 12px;border:1px solid #e5e7eb;background:#f8faf9;font-weight:600;white-space:nowrap">${esc(label)}</td>
          <td style="padding:8px 12px;border:1px solid #e5e7eb">${esc(value)}</td>
        </tr>`,
    )
    .join("");
  return `<table style="border-collapse:collapse;width:100%;font-size:14px">${rows}</table>`;
}

const contactBlock = `
  <h3 style="margin:20px 0 6px;font-size:15px">Contact us</h3>
  <p style="margin:0;color:#374151;font-size:14px">${PHONE} · ${MAIL_TO}<br>${ADDRESS}</p>`;

type SendOpts = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
};

async function send(opts: SendOpts, tag: string): Promise<boolean> {
  const resend = client();
  if (!resend) return false;
  const { data, error } = await resend.emails.send({
    from:     MAIL_FROM,
    to:       [opts.to],
    subject:  opts.subject,
    html:     opts.html,
    replyTo: opts.replyTo,
  });
  if (error) {
    console.error(`[mail:${tag}] FAILED name=${error.name} message=${error.message}`);
    return false;
  }
  console.log(`[mail:${tag}] sent id=${data?.id}`);
  return true;
}

/* ─────────────────────────── Collection ─────────────────────────── */

const COLLECTION_LABELS: [keyof CollectionFormData, string][] = [
  ["firstName",             "First name"],
  ["lastName",              "Last name"],
  ["company",               "Company"],
  ["email",                 "Email"],
  ["phone",                 "Phone"],
  ["assist",                "How can we assist?"],
  ["businessAddress",       "Business address"],
  ["city",                  "City"],
  ["provinceState",         "Province / State"],
  ["postalZip",             "Postal / ZIP"],
  ["numberOfItems",         "Number of items"],
  ["estimatedPickupDate",   "Estimated pickup date"],
  ["preferredCollectionTime","Preferred collection time"],
  ["typeOfEquipment",       "Type of equipment"],
  ["comments",              "Comments"],
];

function collectionPairs(d: CollectionFormData): [string, string][] {
  return COLLECTION_LABELS.map(([k, label]) => [label, String(d[k] ?? "")]);
}

export async function sendCollectionEmails(
  d: CollectionFormData,
  reference: string,
  locale: "en" | "fr" = "en",
): Promise<{ sent: boolean }> {
  const fr = locale === "fr";

  const adminHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#111;max-width:640px">
  <h2 style="color:#0f6b3a;margin:0 0 4px">New collection request</h2>
  <p style="margin:0 0 16px;color:#374151">Reference <strong>${esc(reference)}</strong></p>
  ${table(collectionPairs(d))}
  <p style="margin:16px 0 0;font-size:12px;color:#6b7280">
    Sent from suntechrecycle.com — reply to this email to reach the customer directly.
  </p>
</div>`;

  const customerHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#111;max-width:640px">
  <h2 style="color:#0f6b3a;margin:0 0 12px">
    ${fr ? "Merci pour votre demande de collecte" : "Thank you for your collection request"}
  </h2>
  <p style="margin:0 0 12px;color:#374151">
    ${fr ? `Bonjour ${esc(d.firstName)},` : `Hi ${esc(d.firstName)},`}
  </p>
  <p style="margin:0 0 16px;color:#374151">
    ${fr
      ? "Nous avons bien reçu votre demande et un membre de notre équipe vous répondra sous un jour ouvrable."
      : "We've received your request and a member of our team will get back to you within one business day."}
  </p>
  <p style="margin:0 0 16px;font-size:15px">
    ${fr ? "Votre numéro de référence" : "Your reference number"}:
    <strong style="color:#0f6b3a">${esc(reference)}</strong>
  </p>
  <h3 style="margin:0 0 8px;font-size:15px">${fr ? "Détails soumis" : "Details submitted"}</h3>
  ${table(collectionPairs(d))}
  ${contactBlock}
</div>`;

  // Admin notification → nick@ with Reply-To = customer (so you can reply directly to them)
  const sent = await send(
    {
      to:      MAIL_TO,
      subject: `New Collection Request — ${reference}`,
      html:    adminHtml,
      replyTo: d.email,
    },
    "collection-admin",
  );

  // Customer confirmation → Reply-To = nick@ (so customer can reply back to you)
  if (d.email) {
    await send(
      {
        to:      d.email,
        subject: fr
          ? `Votre demande de collecte SunTech — ${reference}`
          : `Your SunTech collection request — ${reference}`,
        html:    customerHtml,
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
  locale: "en" | "fr" = "en",
): Promise<{ sent: boolean }> {
  const fr = locale === "fr";

  const adminHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#111;max-width:640px">
  <h2 style="color:#0f6b3a;margin:0 0 4px">New contact enquiry</h2>
  <p style="margin:0 0 16px;color:#374151">Reference <strong>${esc(reference)}</strong></p>
  ${table([
    ["Name",    d.name],
    ["Email",   d.email],
    ["Phone",   d.phone],
    ["Company", d.company],
    ["Message", d.message],
  ])}
  <p style="margin:16px 0 0;font-size:12px;color:#6b7280">
    Sent from suntechrecycle.com — reply to this email to reach the sender directly.
  </p>
</div>`;

  const customerHtml = `
<div style="font-family:Arial,Helvetica,sans-serif;color:#111;max-width:640px">
  <h2 style="color:#0f6b3a;margin:0 0 12px">
    ${fr ? "Merci de nous avoir contactés" : "Thanks for reaching out"}
  </h2>
  <p style="margin:0 0 12px;color:#374151">
    ${fr ? `Bonjour ${esc(d.name)},` : `Hi ${esc(d.name)},`}
  </p>
  <p style="margin:0 0 16px;color:#374151">
    ${fr
      ? "Nous avons bien reçu votre message et vous répondrons sous un jour ouvrable."
      : "We've received your message and will reply within one business day."}
  </p>
  <p style="margin:0 0 16px;font-size:15px">
    ${fr ? "Référence" : "Reference"}:
    <strong style="color:#0f6b3a">${esc(reference)}</strong>
  </p>
  ${contactBlock}
</div>`;

  const sent = await send(
    {
      to:      MAIL_TO,
      subject: `New Contact Enquiry — ${reference}`,
      html:    adminHtml,
      replyTo: d.email,
    },
    "contact-admin",
  );

  if (d.email) {
    await send(
      {
        to:      d.email,
        subject: fr
          ? `Nous avons reçu votre message — ${reference}`
          : `We received your message — ${reference}`,
        html:    customerHtml,
        replyTo: MAIL_TO,
      },
      "contact-customer",
    );
  }

  return { sent };
}
