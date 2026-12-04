"use client";

import { Alert, Button, Checkbox, NativeSelect, Paper, Textarea, TextInput } from "@mantine/core";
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
      <Paper ref={statusRef} tabIndex={-1} role="status" withBorder p="lg" className="enter bg-[var(--color-surface)] text-center font-semibold outline-none">
        {state.message}
      </Paper>
    );
  }

  if (closedMessage) return <div className="opacity-80">{closedMessage}</div>;

  const id = (n: string) => `${idPrefix}-${n}`;
  const err = state.fields ?? {};
  const val = state.values ?? {};
  const optional = <span className="font-normal opacity-60">(optional)</span>;

  return (
    // key: remount after each submit so defaultValue restores what was typed
    <form key={JSON.stringify(val)} action={formAction} className="flex flex-col gap-4" noValidate>
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <div className={`grid gap-4 ${phone ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        <TextInput id={id("name")} name="name" label="Name" defaultValue={val.name} autoComplete="name" required withAsterisk={false} error={err.name} />
        <TextInput
          id={id("email")}
          name="email"
          label="Email"
          defaultValue={val.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          withAsterisk={false}
          error={err.email}
        />
        {phone && (
          <TextInput
            id={id("phone")}
            name="phone"
            label={<>Phone {optional}</>}
            defaultValue={val.phone}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={err.phone}
          />
        )}
      </div>

      {fields.map((fld, i) => {
        const n = `d:${fld.label}`;
        const common = {
          id: id(`f${i}`),
          name: n,
          label: (
            <>
              {fld.label} {!fld.required && optional}
            </>
          ),
          required: fld.required,
          withAsterisk: false,
          error: err[n],
        };
        return fld.type === "textarea" ? (
          <Textarea key={fld.label} {...common} defaultValue={val[n]} autosize minRows={4} maxRows={10} placeholder={fld.placeholder} />
        ) : fld.type === "select" ? (
          <NativeSelect
            key={fld.label}
            {...common}
            defaultValue={val[n] ?? ""}
            data={[{ value: "", label: "Choose one", disabled: true }, ...(fld.options ?? [])]}
          />
        ) : (
          <TextInput key={fld.label} {...common} defaultValue={val[n]} type={fld.type ?? "text"} placeholder={fld.placeholder} />
        );
      })}

      {subscribeOption && (
        <Checkbox name="subscribe" defaultChecked size="md" label="Email me about new events and releases" className="min-h-11 content-center" />
      )}

      {/* Honeypot: hidden from people, bots often fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={id("hp")}>Company Website</label>
        <input id={id("hp")} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" loading={pending} loaderProps={{ type: "dots" }}>
        {submitLabel}
      </Button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {state.status === "error" && (
          <Alert role="alert" color="red" variant="light">
            {state.message}
          </Alert>
        )}
      </div>
    </form>
  );
}
