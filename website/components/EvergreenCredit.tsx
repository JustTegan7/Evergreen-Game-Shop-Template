import { siteConfig } from "../lib/site-config";

/**
 * "Site by Evergreen Digital" footer credit. Same design as credit/ in the
 * evergreen-digital repo. Inherits the footer's text color, so it works on
 * light, dark and brand-colored footers with no extra styling.
 *
 * Visits show up in Evergreen's GA4 under source = siteConfig.clientSlug,
 * medium = footer_credit. Keep the anchor text as the brand name.
 * Clients can ask to remove it: set siteConfig.showEvergreenCredit = false.
 */
export function EvergreenCredit({ className = "" }: { className?: string }) {
  if (!siteConfig.showEvergreenCredit) return null;
  const href =
    "https://www.evergreendigitalco.com/?utm_source=" +
    encodeURIComponent(siteConfig.clientSlug) +
    "&utm_medium=footer_credit&utm_campaign=client_sites";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label="Website by Evergreen Digital"
      className={`inline-flex items-center gap-[5px] text-xs leading-none no-underline opacity-65 transition-opacity hover:opacity-100 focus-visible:opacity-100 ${className}`}
    >
      <span>Site by</span>
      <svg width="10" height="12" viewBox="0 0 20 24" aria-hidden="true" focusable="false" className="block flex-none">
        <path fill="currentColor" d="M10 0 16 8.5h-3L19 18H1l6-9.5H4z" />
        <rect fill="currentColor" x="8.5" y="18" width="3" height="6" rx="1" />
      </svg>
      <span className="font-semibold">Evergreen Digital</span>
    </a>
  );
}
