import Link from "next/link";
import { ReactNode } from "react";
import { logoutAction } from "../../app/admin/actions";

export const input =
  "min-h-11 w-full rounded-[min(var(--radius),12px)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-base";
export const btn =
  "press inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] bg-[var(--color-accent)] px-4 text-sm font-semibold text-[var(--color-accent-foreground)]";
export const btnGhost =
  "press inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] border border-[var(--color-border)] px-4 text-sm font-medium";

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium">
      {label}
      {children}
      {hint && <span className="text-xs font-normal text-[var(--color-foreground)]/60">{hint}</span>}
    </label>
  );
}

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/drops", label: "Fair drops" },
  { href: "/admin/inbox", label: "Inbox" },
  { href: "/admin/members", label: "Members" },
];

export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
      <nav aria-label="Admin" className="mb-6 flex flex-wrap items-center gap-2 border-b border-[var(--color-border)] pb-4">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="press rounded-md px-3 py-2 text-sm font-medium hover:bg-[var(--color-foreground)]/5">
            {l.label}
          </Link>
        ))}
        <form action={logoutAction} className="ml-auto">
          <button className="press px-3 py-2 text-sm underline">Sign out</button>
        </form>
      </nav>
      <h1 className="mb-6 text-2xl font-bold">{title}</h1>
      {children}
    </div>
  );
}

export function Stat({ label, value, note }: { label: string; value: ReactNode; note?: string }) {
  return (
    <div className="rounded-[min(var(--radius),16px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <p className="text-sm text-[var(--color-foreground)]/70">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
      {note && <p className="mt-1 text-xs text-[var(--color-foreground)]/60">{note}</p>}
    </div>
  );
}
