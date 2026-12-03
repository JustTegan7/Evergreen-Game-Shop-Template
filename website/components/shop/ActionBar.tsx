import Link from "next/link";
import { siteConfig } from "../../lib/site-config";
import { mapQuery } from "../../lib/content";
import { telHref } from "../../lib/format";

const icon = (d: string) => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const CAL = "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z";
const PIN = "M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";
const PHONE = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z";

/**
 * Sticky bottom bar on phones: the shop's primary action (Events/RSVP)
 * plus Directions and Call. Hidden on tablets and up.
 */
export function ActionBar() {
  const q = mapQuery();
  const item = "press flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-[var(--color-border)] bg-[var(--color-background)]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <Link href="/events" className={`${item} bg-[var(--color-accent)] text-[var(--color-accent-foreground)]`}>
        {icon(CAL)} Events + RSVP
      </Link>
      {q && (
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`} target="_blank" rel="noopener noreferrer" data-lead="actionbar_directions" data-lead-type="directions" className={item}>
          {icon(PIN)} Directions
        </a>
      )}
      {siteConfig.phone && (
        <a href={telHref(siteConfig.phone)} data-lead="actionbar_call" data-lead-type="call" className={item}>
          {icon(PHONE)} Call
        </a>
      )}
    </nav>
  );
}
