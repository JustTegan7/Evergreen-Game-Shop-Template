import type { Metadata } from "next";
import { ReactNode } from "react";
import { adminConfigured, isAdmin } from "../../lib/admin-auth";
import { dbEnabled } from "../../lib/db";
import { loginAction } from "./actions";
import { btn, input } from "../../components/admin/ui";

export const metadata: Metadata = { title: "Shop admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <h1 className="text-2xl font-bold">{title}</h1>
      <div className="mt-4 space-y-3 text-[var(--color-foreground)]/80">{children}</div>
    </div>
  );
}

export default async function AdminLayout({ children }: { children: ReactNode }) {
  if (!adminConfigured()) {
    return (
      <Notice title="Admin isn't set up yet">
        <p>
          In Vercel, add an environment variable <code>ADMIN_PASSWORD</code> (8+ characters), then redeploy.
        </p>
      </Notice>
    );
  }
  if (!(await isAdmin())) {
    return (
      <Notice title="Shop admin">
        <form action={loginAction} className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Password
            <input name="password" type="password" autoComplete="current-password" required className={input} />
          </label>
          <button className={btn}>Sign in</button>
        </form>
      </Notice>
    );
  }
  if (!dbEnabled()) {
    return (
      <Notice title="Connect a database">
        <p>
          In Vercel, open this project → Storage → add <strong>Neon</strong> (free). It sets <code>DATABASE_URL</code>{" "}
          for you. Redeploy, and the admin is ready. Tables are created automatically.
        </p>
      </Notice>
    );
  }
  return <>{children}</>;
}
