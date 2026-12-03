"use client";

import { useActionState, useEffect } from "react";
import { subscribeAction, type FormState } from "../../app/shop-actions";
import { trackLead } from "../../lib/analytics";

/** Email-only signup for release + event alerts. */
export function SubscribeForm({ source, id = "subscribe" }: { source: string; id?: string }) {
  const [state, action, pending] = useActionState(subscribeAction, { status: "idle", message: "" } as FormState);
  useEffect(() => {
    if (state.status === "ok") trackLead(`subscribe_${source}`, "signup");
  }, [state, source]);
  if (state.status === "ok") return <p role="status" className="font-semibold">{state.message}</p>;
  return (
    <form action={action} className="flex flex-col gap-2" noValidate>
      <input type="hidden" name="source" value={source} />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <label htmlFor={`${id}-email`} className="text-sm font-medium">
        Get event + release alerts
      </label>
      <div className="flex gap-2">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          defaultValue={state.values?.email}
          aria-invalid={state.status === "error" || undefined}
          placeholder="you@email.com"
          className="min-h-11 min-w-0 flex-1 rounded-[min(var(--radius),12px)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-base"
        />
        <button disabled={pending} className="press min-h-11 shrink-0 rounded-[var(--radius)] bg-[var(--color-accent)] px-4 text-sm font-semibold text-[var(--color-accent-foreground)]">
          {pending ? "..." : "Sign up"}
        </button>
      </div>
      <div aria-live="polite">{state.status === "error" && <p role="alert" className="text-sm text-red-500">{state.message}</p>}</div>
    </form>
  );
}
