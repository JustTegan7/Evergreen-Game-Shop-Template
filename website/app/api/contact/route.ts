import { deliverLead, deliveryConfigured, validateLead } from "../../../lib/leads";

// Basic per-instance rate limit: 5 submissions / 10 min per IP.
// (Serverless instances don't share memory, so this is a speed bump for
// bots, not a hard guarantee. The honeypot field catches most spam.)
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

export async function POST(request: Request) {
  // Only accept posts from this site's own pages.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ ok: false, error: "forbidden" }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real people never see or fill this field. Pretend success.
  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return Response.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const result = validateLead(body);
  if ("errors" in result) {
    return Response.json({ ok: false, error: "invalid", fields: result.errors }, { status: 422 });
  }

  if (!deliveryConfigured()) {
    console.warn("[contact] form submitted but no delivery is configured (RESEND_API_KEY / CONTACT_WEBHOOK_URL)");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    await deliverLead(result.lead);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
