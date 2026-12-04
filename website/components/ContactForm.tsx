"use client";

import { FormEvent, useState } from "react";
import { Alert, NativeSelect, Paper, Textarea, TextInput } from "@mantine/core";
import { Button } from "./ui/Button";
import { trackLead } from "../lib/analytics";

type Status = "idle" | "submitting" | "success" | "error" | "not_configured" | "rate_limited";
type FieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

/**
 * Contact form: posts to /api/contact (app/api/contact/route.ts), which
 * emails the lead and/or forwards it to a webhook. Honeypot spam field,
 * field-level errors, and a GA4 generate_lead event on success.
 */
export function ContactForm({
  services = [],
  phone,
  email,
}: {
  services?: string[];
  phone?: string;
  email?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    // Quick client-side check so people get instant feedback.
    const next: FieldErrors = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email?.trim() ?? "")) next.email = "Please enter a valid email address.";
    if (!data.message?.trim()) next.message = "Please add a short message.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, page: window.location.pathname }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        trackLead("contact_form", "form");
        setStatus("success");
        form.reset();
      } else if (json.error === "invalid" && json.fields) {
        setErrors(json.fields);
        setStatus("idle");
      } else if (json.error === "not_configured" || json.error === "rate_limited") {
        setStatus(json.error);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <Paper role="status" withBorder p="xl" className="enter bg-[var(--color-surface)] text-center">
        <p className="font-semibold">Thanks, your message is on its way.</p>
        <p className="mt-1 text-sm text-[var(--color-foreground)]/70">We&apos;ll get back to you soon.</p>
      </Paper>
    );
  }

  const fallback = [phone && `call ${phone}`, email && `email ${email}`].filter(Boolean).join(" or ");
  const optional = <span className="font-normal text-[var(--color-foreground)]/60">(optional)</span>;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <TextInput id="name" name="name" label="Name" autoComplete="name" required withAsterisk={false} error={errors.name} />

      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          id="email"
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          inputMode="email"
          required
          withAsterisk={false}
          error={errors.email}
        />
        <TextInput
          id="phone"
          name="phone"
          type="tel"
          label={<>Phone {optional}</>}
          autoComplete="tel"
          inputMode="tel"
          error={errors.phone}
        />
      </div>

      {services.length > 0 && (
        <NativeSelect
          id="service"
          name="service"
          defaultValue=""
          label={<>What do you need? {optional}</>}
          data={[{ value: "", label: "Choose one" }, ...services, "Something else"]}
        />
      )}

      <Textarea
        id="message"
        name="message"
        label="Message"
        required
        withAsterisk={false}
        autosize
        minRows={4}
        maxRows={10}
        error={errors.message}
      />

      {/* Honeypot: hidden from people, bots often fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company_website">Company Website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" loading={status === "submitting"} loaderProps={{ type: "dots" }}>
        Send message
      </Button>

      <div aria-live="polite">
        {status === "error" && (
          <Alert role="alert" color="red" variant="light">
            Something went wrong sending your message. Please try again{fallback ? `, or ${fallback}` : ""}.
          </Alert>
        )}
        {status === "rate_limited" && (
          <Alert role="alert" color="red" variant="light">
            Too many messages in a short time. Please wait a few minutes{fallback ? `, or ${fallback}` : ""}.
          </Alert>
        )}
        {status === "not_configured" && (
          <Alert role="alert" variant="light">
            Our online form isn&apos;t accepting messages yet.{" "}
            {fallback ? `Please ${fallback} and we'll help you right away.` : "Please reach out by phone or email."}
          </Alert>
        )}
      </div>
    </form>
  );
}
