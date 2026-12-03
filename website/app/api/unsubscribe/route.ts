import { emailTokenValid } from "../../../lib/admin-auth";
import { dbEnabled } from "../../../lib/db";
import { unsubscribe } from "../../../lib/shop-data";
import { siteConfig } from "../../../lib/site-config";

const page = (msg: string, status = 200) =>
  new Response(
    `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Email preferences</title><body style="font:18px/1.5 system-ui;max-width:32rem;margin:15vh auto;padding:0 1rem"><h1 style="font-size:1.5rem">${msg}</h1><p><a href="${siteConfig.url}">Back to ${siteConfig.businessName.replace(/</g, "&lt;")}</a></p>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } }
  );

/** One-click unsubscribe from the weekly email (signed link, so nobody can unsubscribe others). */
async function handle(req: Request) {
  const u = new URL(req.url);
  const e = u.searchParams.get("e") ?? "";
  const t = u.searchParams.get("t") ?? "";
  if (!e || !t || !emailTokenValid(e, t) || !dbEnabled()) return page("That unsubscribe link isn't valid.", 400);
  await unsubscribe(e);
  return page("You're unsubscribed. No more weekly emails.");
}
export const GET = handle;
export const POST = handle; // List-Unsubscribe one-click
