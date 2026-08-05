import { NextResponse } from "next/server";
import { validateContact, type ContactFormData } from "@/lib/contactForm";
import { sendContactEmail } from "@/lib/mailer";
import { generateReference } from "@/lib/reference";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Partial<ContactFormData>;
  try {
    body = (await req.json()) as Partial<ContactFormData>;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: pretend success, send nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, reference: generateReference() });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const reference = generateReference();
  const locale = (body as { locale?: string }).locale === "fr" ? "fr" : "en";
  void sendContactEmail(body as ContactFormData, reference, locale).catch((err) =>
    console.error("[contact] email error", err),
  );

  return NextResponse.json({ ok: true, reference });
}
