"use client";

import { Button, TextInput } from "@mantine/core";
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
      <div className="flex items-end gap-2">
        <TextInput
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          withAsterisk={false}
          label="Get event + release alerts"
          defaultValue={state.values?.email}
          error={state.status === "error" ? true : undefined}
          placeholder="you@email.com"
          className="min-w-0 flex-1"
        />
        <Button type="submit" loading={pending} loaderProps={{ type: "dots" }} className="shrink-0">
          Sign up
        </Button>
      </div>
      <div aria-live="polite">{state.status === "error" && <p role="alert" className="text-sm text-red-500">{state.message}</p>}</div>
    </form>
  );
}
