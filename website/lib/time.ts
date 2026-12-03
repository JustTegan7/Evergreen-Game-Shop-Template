import { shopConfig } from "./shop-config";

const TZ = shopConfig.timezone;

/** Offset (ms) of the shop's time zone from UTC at a given instant. */
function tzOffset(at: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(at)
      .map((p) => [p.type, p.value])
  );
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  return asUtc - at.getTime();
}

/** "2027-01-08T19:00" in the shop's time zone -> real instant. */
export function fromShopLocal(local: string) {
  const [d, t = "00:00"] = local.split("T");
  const [y, m, day] = d.split("-").map(Number);
  const [hh, mm] = t.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, day, hh, mm);
  const first = guess - tzOffset(new Date(guess));
  return new Date(guess - tzOffset(new Date(first)));
}

/** Instant -> "2027-01-08T19:00" in the shop's time zone (for datetime-local inputs). */
export function toShopLocal(at: Date) {
  const shifted = new Date(at.getTime() + tzOffset(at));
  return shifted.toISOString().slice(0, 16);
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: TZ, ...opts });
export const formatDay = (d: Date) => fmt({ weekday: "short", month: "short", day: "numeric" }).format(d);
export const formatTime = (d: Date) => fmt({ hour: "numeric", minute: "2-digit" }).format(d);
export const formatFull = (d: Date) => fmt({ weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }).format(d);
export const formatDate = (d: Date) => fmt({ month: "short", day: "numeric", year: "numeric" }).format(d);

/** Next date (shop time) that falls on `weekday` (0=Sun) at "HH:MM". */
export function nextWeekday(weekday: number, time: string, from = new Date()) {
  const today = toShopLocal(from).slice(0, 10);
  const base = new Date(today + "T00:00:00Z");
  const diff = (weekday - base.getUTCDay() + 7) % 7;
  base.setUTCDate(base.getUTCDate() + diff);
  const at = fromShopLocal(`${base.toISOString().slice(0, 10)}T${time}`);
  if (at.getTime() >= from.getTime() - 3 * 3600_000) return at;
  // Today's already over: use next week's (recomputed, so DST is handled).
  base.setUTCDate(base.getUTCDate() + 7);
  return fromShopLocal(`${base.toISOString().slice(0, 10)}T${time}`);
}
