"use client";

import { ReactNode } from "react";
import { siteConfig } from "../lib/site-config";
import { telHref } from "../lib/format";
import { trackLead } from "../lib/analytics";

/** Tap-to-call link that also fires the GA4 lead event. */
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
    <a href={telHref(siteConfig.phone)} className={className} onClick={() => trackLead(source)}>
      {children ?? siteConfig.phone}
    </a>
  );
}
