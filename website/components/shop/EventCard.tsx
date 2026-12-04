import Link from "next/link";
import { Badge } from "@mantine/core";
import type { ShopEvent } from "../../lib/shop-data";
import { formatTime } from "../../lib/time";
import { shopConfig, gameInfo } from "../../lib/shop-config";
import { GameChip } from "./GameChip";

const dayParts = (d: Date) => {
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: shopConfig.timezone, ...o }).format(d);
  return { wd: f({ weekday: "short" }), day: f({ day: "numeric" }), mon: f({ month: "short" }) };
};

export function seatsLeft(e: Pick<ShopEvent, "capacity" | "rsvpCount">) {
  return e.capacity == null ? null : Math.max(e.capacity - e.rsvpCount, 0);
}

/** Event row: date block, title, game, fee, seats left, beginner tag. */
export function EventCard({ event }: { event: ShopEvent }) {
  const left = seatsLeft(event);
  const p = dayParts(event.startsAt);
  return (
    <Link
      href={`/events/${event.slug}`}
      className="press group flex gap-4 rounded-[min(var(--radius),20px)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[var(--color-accent)]"
      style={{ borderLeft: `4px solid ${gameInfo(event.game).color}` }}
    >
      <div className="flex w-14 shrink-0 flex-col items-center justify-center rounded-[min(var(--radius),12px)] bg-[var(--color-background)] py-2 text-center leading-tight">
        <span className="text-xs uppercase opacity-70">{p.wd}</span>
        <span className="text-2xl font-bold tabular-nums">{p.day}</span>
        <span className="text-xs uppercase opacity-70">{p.mon}</span>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <GameChip game={event.game} />
          {event.beginner && (
            <Badge variant="light" radius="xl" tt="none">
              Beginner friendly
            </Badge>
          )}
          {event.sample && (
            <Badge variant="outline" color="gray" radius="xl" tt="none" className="border-dashed opacity-70" data-sample="true">
              Sample
            </Badge>
          )}
        </div>
        <h3 className="mt-1.5 font-semibold [overflow-wrap:anywhere] [@media(hover:hover)_and_(pointer:fine)]:group-hover:underline">{event.title}</h3>
        <p className="mt-0.5 text-sm opacity-75">
          {formatTime(event.startsAt)} · {event.fee}
          {event.format && ` · ${event.format}`}
        </p>
      </div>
      {left != null && (
        <div className="shrink-0 self-center text-right">
          {left === 0 ? (
            <span className="text-sm font-semibold opacity-70">Full</span>
          ) : (
            <>
              <span className={`block text-lg font-bold tabular-nums ${left <= 5 ? "text-[var(--color-accent)]" : ""}`}>{left}</span>
              <span className="text-xs opacity-70">seats left</span>
            </>
          )}
        </div>
      )}
    </Link>
  );
}
