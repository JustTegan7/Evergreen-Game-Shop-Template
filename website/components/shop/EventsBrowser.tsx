"use client";

import { useMemo, useState } from "react";
import type { ShopEvent } from "../../lib/shop-data";

/**
 * Filter-by-game chips + list/calendar toggle. The cards themselves are
 * rendered on the server and passed in, so this only shows/hides them.
 */
export function EventsBrowser({
  events,
  cards,
  games,
  timezone,
}: {
  events: Pick<ShopEvent, "slug" | "game" | "startsAt" | "title">[];
  cards: Record<string, React.ReactNode>;
  games: { key: string; name: string; color: string }[];
  timezone: string;
}) {
  const [game, setGame] = useState("all");
  const [view, setView] = useState<"list" | "calendar">("list");
  const shown = events.filter((e) => game === "all" || e.game === game);
  const present = games.filter((g) => events.some((e) => e.game === g.key));

  const chip = (active: boolean) =>
    `press min-h-11 rounded-full border px-4 text-sm font-medium ${active ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)]" : "border-[var(--color-border)]"}`;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Filter by game" className="flex flex-wrap gap-2">
          <button className={chip(game === "all")} aria-pressed={game === "all"} onClick={() => setGame("all")}>
            All games
          </button>
          {present.map((g) => (
            <button key={g.key} className={chip(game === g.key)} aria-pressed={game === g.key} onClick={() => setGame(g.key)}>
              {g.name}
            </button>
          ))}
        </div>
        <div role="group" aria-label="View" className="ml-auto flex gap-1 rounded-full border border-[var(--color-border)] p-1">
          {(["list", "calendar"] as const).map((v) => (
            <button
              key={v}
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`press min-h-9 rounded-full px-4 text-sm capitalize ${view === v ? "bg-[var(--color-foreground)] text-[var(--color-background)]" : ""}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 && <p className="opacity-70">No upcoming events for this game yet.</p>}

      {view === "list" ? (
        <ul className="grid gap-3">
          {shown.map((e) => (
            <li key={e.slug}>{cards[e.slug]}</li>
          ))}
        </ul>
      ) : (
        <MonthGrid events={shown} games={games} timezone={timezone} />
      )}
    </div>
  );
}

function MonthGrid({
  events,
  games,
  timezone,
}: {
  events: Pick<ShopEvent, "slug" | "game" | "startsAt" | "title">[];
  games: { key: string; color: string }[];
  timezone: string;
}) {
  const key = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: timezone }).format(d); // YYYY-MM-DD
  const today = key(new Date());
  const [offset, setOffset] = useState(0);
  const { cells, label } = useMemo(() => {
    const [y, m] = today.split("-").map(Number);
    const first = new Date(Date.UTC(y, m - 1 + offset, 1));
    const days = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    const lead = first.getUTCDay();
    const out: (string | null)[] = Array(lead).fill(null);
    for (let d = 1; d <= days; d++) out.push(new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), d)).toISOString().slice(0, 10));
    return { cells: out, label: first.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }) };
  }, [today, offset]);
  const byDay = new Map<string, typeof events>();
  events.forEach((e) => byDay.set(key(new Date(e.startsAt)), [...(byDay.get(key(new Date(e.startsAt))) ?? []), e]));
  const color = (g: string) => games.find((x) => x.key === g)?.color ?? "#888";

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button className="press min-h-11 px-3 text-sm underline disabled:opacity-40" disabled={offset === 0} onClick={() => setOffset((o) => o - 1)}>
          ← Prev
        </button>
        <p className="font-semibold">{label}</p>
        <button className="press min-h-11 px-3 text-sm underline" disabled={offset >= 3} onClick={() => setOffset((o) => o + 1)}>
          Next →
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-xs opacity-70" aria-hidden="true">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((c, i) =>
          c ? (
            <div
              key={c}
              className={`min-h-16 rounded-md border p-1 text-left sm:min-h-24 ${c === today ? "border-[var(--color-accent)]" : "border-[var(--color-border)]"} ${c < today ? "opacity-40" : ""}`}
            >
              <span className="text-xs tabular-nums opacity-70">{Number(c.slice(8))}</span>
              <ul className="mt-0.5 space-y-0.5">
                {(byDay.get(c) ?? []).map((e) => (
                  <li key={e.slug}>
                    <a href={`/events/${e.slug}`} className="flex items-center gap-1 rounded px-0.5 text-[11px] leading-tight hover:underline" title={e.title}>
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color(e.game) }} />
                      <span className="hidden truncate sm:inline">{e.title}</span>
                      <span className="sr-only sm:hidden">{e.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div key={`x${i}`} />
          )
        )}
      </div>
    </div>
  );
}
