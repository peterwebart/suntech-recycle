import { NextResponse } from "next/server";
import { validateContact, type ContactFormData } from "@/lib/contactForm";
import { sendContactEmail } from "@/lib/mailer";
import { generateReference } from "@/lib/reference";
import { rateLimited, clientKey } from "@/lib/rateLimit";
import { storeSubmission, emailOutcome } from "@/lib/submissions";

export const runtime = "nodejs";

const MIN_FILL_MS = 2500;

export async function POST(req: Request) {
  if (rateLimited(clientKey(req, "contact"))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: Partial<ContactFormData> & { locale?: string; startedAt?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot and timing check: pretend success, send nothing.
  const started = Number(body.startedAt);
  if (
    (typeof body.website === "string" && body.website.trim() !== "") ||
    (Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS)
  ) {
    return NextResponse.json({ ok: true, reference: generateReference() });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const reference = generateReference();
  const locale = body.locale === "fr" ? "fr" : "en";
  const d = body as ContactFormData;
  const email = emailOutcome(sendContactEmail(d, reference, locale), "contact");
  void storeSubmission(
    {
      form: "contact",
      reference,
      locale,
      name: String(d.name ?? "").trim(),
      company: String(d.company ?? "").trim(),
      email: String(d.email ?? "").trim(),
      phone: String(d.phone ?? "").trim(),
      fields: [
        { label: "Name", value: String(d.name ?? "").trim() },
        { label: "Company", value: String(d.company ?? "").trim() },
        { label: "Email", value: String(d.email ?? "").trim() },
        { label: "Phone", value: String(d.phone ?? "").trim() },
        { label: "Message", value: String(d.message ?? "").trim() },
      ],
    },
    email,
  );

  return NextResponse.json({ ok: true, reference });
}
