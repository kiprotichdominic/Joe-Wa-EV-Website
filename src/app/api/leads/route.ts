import { NextResponse, type NextRequest } from "next/server";

// Forwards website forms to the dashboard API (POST /public/leads, SPEC §4).
// Done on the server so the API address stays private and no CORS is needed.
// The API validates every field, rate-limits by IP, enforces consent and
// drops honeypot submissions; this route only passes the request through.

const error = (status: number, code: string, message: string) =>
  NextResponse.json({ error: { code, message, fields: {} } }, { status });

// Same code whether the API is unset or unreachable, so the form can offer a WhatsApp fallback.
const unavailable = () =>
  error(503, "unavailable", "We couldn't send your details just now. Send them to us on WhatsApp instead and we'll call you back.");

export async function POST(req: NextRequest) {
  const base = process.env.LEADS_API_URL;
  if (!base) return unavailable();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return error(400, "invalid_json", "Something went wrong sending the form. Please try again.");
  }
  const type = (body as { type?: unknown })?.type;
  if (type !== "driver" && type !== "investor") return error(400, "invalid_type", "Unknown form.");

  const forwardedFor = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "";

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/public/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(forwardedFor && { "X-Forwarded-For": forwardedFor }),
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const isJson = res.headers.get("content-type")?.includes("application/json");
    // Wrong URL, proxy error page or API down: don't pass HTML or a 5xx through.
    if (res.status >= 500 || res.status === 404 || res.status === 405 || !isJson) {
      if (res.ok) return NextResponse.json({ ok: true }, { status: res.status }); // accepted, odd body
      return unavailable();
    }
    const text = await res.text();
    return new NextResponse(text || null, { status: res.status, headers: { "Content-Type": "application/json" } });
  } catch {
    return unavailable();
  }
}
