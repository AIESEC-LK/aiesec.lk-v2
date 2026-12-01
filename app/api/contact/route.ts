import { NextResponse } from "next/server";

const MAX_LENGTHS = { name: 200, email: 320, subject: 300, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const scriptUrl = process.env.CONTACT_FORM_SCRIPT_URL;
  if (!scriptUrl) {
    console.error("CONTACT_FORM_SCRIPT_URL is not set");
    return NextResponse.json(
      { ok: false, error: "Contact form is not configured" },
      { status: 500 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const field = (key: keyof typeof MAX_LENGTHS) =>
    typeof body[key] === "string" ? (body[key] as string).trim() : "";

  const data = {
    name: field("name"),
    email: field("email"),
    subject: field("subject"),
    message: field("message"),
  };

  if (!data.name || !data.email || !data.subject || !data.message) {
    return NextResponse.json({ ok: false, error: "All fields are required" }, { status: 400 });
  }
  if (!EMAIL_RE.test(data.email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address" }, { status: 400 });
  }
  for (const key of Object.keys(MAX_LENGTHS) as (keyof typeof MAX_LENGTHS)[]) {
    if (data[key].length > MAX_LENGTHS[key]) {
      return NextResponse.json({ ok: false, error: `${key} is too long` }, { status: 400 });
    }
  }

  try {
    // Apps Script answers POSTs with a redirect; fetch follows it to the JSON result.
    const res = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...data, secret: process.env.CONTACT_FORM_SECRET ?? "" }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });

    const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !result?.ok) {
      console.error("Apps Script error", res.status, result);
      return NextResponse.json({ ok: false, error: "Failed to send message" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form request failed", err);
    return NextResponse.json({ ok: false, error: "Failed to send message" }, { status: 502 });
  }
}
