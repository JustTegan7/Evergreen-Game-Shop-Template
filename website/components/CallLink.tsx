import { ReactNode } from "react";
import { siteConfig } from "../lib/site-config";
import { telHref } from "../lib/format";

/**
 * Tap-to-call link. Plain HTML (no client JS): the `data-lead` attribute is
 * picked up by the small click script in app/layout.tsx, which fires the
 * GA4 generate_lead event, same as trackLead().
 */
export function CallLink({
  source,
  className = "",
  children,
}: {
  source: string;
  className?: string;
  children?: ReactNode;
}) {
  if (!siteConfig.phone) return null;
  return (
    <a href={telHref(siteConfig.phone)} className={className} data-lead={source} data-lead-type="call">
      {children ?? siteConfig.phone}
    </a>
  );
}
