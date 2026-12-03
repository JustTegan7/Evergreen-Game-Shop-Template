"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "../../app/shop-actions";
import { trackLead, type LeadType } from "../../lib/analytics";

export type ExtraField = {
  /** Shown to the owner as the label in the inbox/email. */
  label: string;
  type?: "text" | "textarea" | "select" | "date" | "number";
  options?: string[];
  required?: boolean;
  placeholder?: string;
};

const input =
  "min-h-11 w-full rounded-[min(var(--radius),12px)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-base aria-[invalid=true]:border-red-500";

/**
 * One form component for every public game-shop form. Name + email
 * (+ phone) are built in; `fields` adds extra questions. Successful
 * submits fire the GA4 lead event with the given type.
 */
export function ShopForm({
  action,
  hidden = {},
  fields = [],
  phone = false,
  subscribeOption = true,
  submitLabel,
  leadType,
  leadSource,
  idPrefix,
  closedMessage,
}: {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  hidden?: Record<string, string | number>;
  fields?: ExtraField[];
  phone?: boolean;
  subscribeOption?: boolean;
  submitLabel: string;
  leadType: LeadType;
  leadSource: string;
  idPrefix: string;
  /** e.g. "This event is full". Shown instead of the form, but never over a
   *  success message: the person who takes the last seat still sees "You're in". */
  closedMessage?: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, { status: "idle", message: "" } as FormState);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "ok") trackLead(leadSource, leadType);
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state, leadSource, leadType]);

  if (state.status === "ok") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-[min(var(--radius),16px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-center font-semibold outline-none">
        {state.message}
      </div>
    );
  }

  if (closedMessage) return <div className="opacity-80">{closedMessage}</div>;

  const id = (n: string) => `${idPrefix}-${n}`;
  const err = state.fields ?? {};
  const val = state.values ?? {};
  const fieldProps = (n: string) => ({
    id: id(n),
    name: n,
    "aria-invalid": err[n] ? true : undefined,
    "aria-describedby": err[n] ? id(`${n}-err`) : undefined,
  });
  const errorText = (n: string) =>
    err[n] && (
      <p id={id(`${n}-err`)} className="text-sm text-red-500">
        {err[n]}
      </p>
    );

  return (
    // key: remount after each submit so defaultValue restores what was typed
    <form key={JSON.stringify(val)} action={formAction} className="flex flex-col gap-4" noValidate>
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <div className={`grid gap-4 ${phone ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id("name")} className="text-sm font-medium">Name</label>
          <input {...fieldProps("name")} defaultValue={val.name} autoComplete="name" required className={input} />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id("email")} className="text-sm font-medium">Email</label>
          <input {...fieldProps("email")} defaultValue={val.email} type="email" inputMode="email" autoComplete="email" required className={input} />
          {errorText("email")}
        </div>
        {phone && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={id("phone")} className="text-sm font-medium">
              Phone <span className="font-normal opacity-60">(optional)</span>
            </label>
            <input {...fieldProps("phone")} defaultValue={val.phone} type="tel" inputMode="tel" autoComplete="tel" className={input} />
            {errorText("phone")}
          </div>
        )}
      </div>

      {fields.map((fld, i) => {
        const n = `d:${fld.label}`;
        const fid = id(`f${i}`);
        return (
          <div key={fld.label} className="flex flex-col gap-1.5">
            <label htmlFor={fid} className="text-sm font-medium">
              {fld.label} {!fld.required && <span className="font-normal opacity-60">(optional)</span>}
            </label>
            {fld.type === "textarea" ? (
              <textarea id={fid} name={n} defaultValue={val[n]} rows={4} required={fld.required} placeholder={fld.placeholder} className={input} />
            ) : fld.type === "select" ? (
              <select id={fid} name={n} required={fld.required} defaultValue={val[n] ?? ""} className={input}>
                <option value="" disabled>
                  Choose one
                </option>
                {fld.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input id={fid} name={n} defaultValue={val[n]} type={fld.type ?? "text"} required={fld.required} placeholder={fld.placeholder} className={input} />
            )}
          </div>
        );
      })}

      {subscribeOption && (
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input type="checkbox" name="subscribe" defaultChecked className="h-5 w-5 shrink-0" />
          Email me about new events and releases
        </label>
      )}

      {/* Honeypot: hidden from people, bots often fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={id("hp")}>Company Website</label>
        <input id={id("hp")} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        disabled={pending}
        className="press inline-flex min-h-11 items-center justify-center rounded-[var(--radius)] bg-[var(--color-accent)] px-5 text-sm font-semibold text-[var(--color-accent-foreground)] disabled:opacity-60"
      >
        {pending ? "Sending..." : submitLabel}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {state.status === "error" && (
          <p role="alert" className="text-sm text-red-500">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
