"use client";

import { FormEvent, useState } from "react";
import { Button } from "./ui/Button";
import { trackLead } from "../lib/analytics";

type Status = "idle" | "submitting" | "success" | "error" | "not_configured" | "rate_limited";
type FieldErrors = Partial<Record<"name" | "email" | "phone" | "message", string>>;

const inputClass =
  "min-h-11 w-full rounded-[min(var(--radius),12px)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-2 text-base aria-[invalid=true]:border-red-600";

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
      <div role="status" className="rounded-[min(var(--radius),24px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center">
        <p className="font-semibold">Thanks, your message is on its way.</p>
        <p className="mt-1 text-sm text-[var(--color-foreground)]/70">We&apos;ll get back to you soon.</p>
      </div>
    );
  }

  const field = (name: keyof FieldErrors) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const err = (name: keyof FieldErrors) =>
    errors[name] && (
      <p id={`${name}-error`} className="text-sm text-red-600">
        {errors[name]}
      </p>
    );
  const fallback = [phone && `call ${phone}`, email && `email ${email}`].filter(Boolean).join(" or ");

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input {...field("name")} type="text" autoComplete="name" required className={inputClass} />
        {err("name")}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" required className={inputClass} />
          {err("email")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-medium">
            Phone <span className="font-normal text-[var(--color-foreground)]/60">(optional)</span>
          </label>
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" className={inputClass} />
          {err("phone")}
        </div>
      </div>

      {services.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor="service" className="text-sm font-medium">
            What do you need? <span className="font-normal text-[var(--color-foreground)]/60">(optional)</span>
          </label>
          <select id="service" name="service" defaultValue="" className={inputClass}>
            <option value="">Choose one</option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea {...field("message")} required rows={4} className={inputClass} />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people, bots often fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company_website">Company Website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send message"}
      </Button>

      <div aria-live="polite">
        {status === "error" && (
          <p role="alert" className="text-sm text-red-600">
            Something went wrong sending your message. Please try again{fallback ? `, or ${fallback}` : ""}.
          </p>
        )}
        {status === "rate_limited" && (
          <p role="alert" className="text-sm text-red-600">
            Too many messages in a short time. Please wait a few minutes{fallback ? `, or ${fallback}` : ""}.
          </p>
        )}
        {status === "not_configured" && (
          <p role="alert" className="text-sm">
            Our online form isn&apos;t accepting messages yet.{" "}
            {fallback ? `Please ${fallback} and we'll help you right away.` : "Please reach out by phone or email."}
          </p>
        )}
      </div>
    </form>
  );
}
