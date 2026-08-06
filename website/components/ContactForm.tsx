"use client";

import { FormEvent, useState } from "react";
import { Button } from "./ui/Button";
import { trackLead } from "../lib/analytics";

/**
 * Basic contact form: semantic label/input pairing for accessibility,
 * a honeypot field for spam, and a GA4 generate_lead event on submit.
 * Wire the actual submit handler up to whatever backend/email service
 * the client site uses (a route handler, Formspree, etc.).
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — real users never fill this in, bots usually do.
    if (data.get("company_website")) return;

    setStatus("submitting");
    try {
      // TODO: replace with the real submit endpoint for this client site.
      await new Promise((resolve) => setTimeout(resolve, 500));
      trackLead("contact_form");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p role="status">Thanks — we&apos;ll be in touch soon.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input id="name" name="name" type="text" required className="rounded-md border border-[var(--color-border)] px-3 py-2" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" required className="rounded-md border border-[var(--color-border)] px-3 py-2" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea id="message" name="message" required rows={4} className="rounded-md border border-[var(--color-border)] px-3 py-2" />
      </div>

      {/* Honeypot — visually hidden, still in the tab order for real users to skip, bots often fill it */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company_website">Company Website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send message"}
      </Button>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          Something went wrong — please try again.
        </p>
      )}
    </form>
  );
}
