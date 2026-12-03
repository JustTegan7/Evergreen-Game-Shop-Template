import { saveEvent } from "../../app/admin/actions";
import { shopConfig } from "../../lib/shop-config";
import type { ShopEvent } from "../../lib/shop-data";
import { toShopLocal } from "../../lib/time";
import { Field, btn, input } from "./ui";

/** Create (no event) or edit (event given). */
export function EventForm({ event }: { event?: ShopEvent }) {
  return (
    <form action={saveEvent} className="grid gap-4 sm:grid-cols-2">
      {event && <input type="hidden" name="id" value={event.id} />}
      <Field label="Title">
        <input name="title" required maxLength={120} defaultValue={event?.title} className={input} placeholder="Friday Night Magic: Draft" />
      </Field>
      <Field label="Game">
        <select name="game" defaultValue={event?.game ?? "magic"} className={input}>
          {shopConfig.games.map((g) => (
            <option key={g.key} value={g.key}>
              {g.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Starts" hint={`Shop time (${shopConfig.timezone})`}>
        <input name="starts_at" type="datetime-local" required defaultValue={event ? toShopLocal(event.startsAt) : undefined} className={input} />
      </Field>
      <Field label="Length (minutes)">
        <input name="duration_min" type="number" min={15} step={15} defaultValue={event?.durationMin ?? 180} className={input} />
      </Field>
      <Field label="Entry fee">
        <input name="fee" defaultValue={event?.fee ?? "Free"} className={input} placeholder="$15" />
      </Field>
      <Field label="Seats" hint="Leave blank for unlimited">
        <input name="capacity" type="number" min={1} defaultValue={event?.capacity ?? ""} className={input} />
      </Field>
      <Field label="Format">
        <input name="format" defaultValue={event?.format} className={input} placeholder="Booster draft, 3 rounds Swiss" />
      </Field>
      <Field label="Prizes">
        <input name="prizes" defaultValue={event?.prizes} className={input} placeholder="1 pack per win" />
      </Field>
      <Field label="Repeats note" hint='Shown on the event, e.g. "Every Friday"'>
        <input name="recurrence_note" defaultValue={event?.recurrenceNote} className={input} />
      </Field>
      {!event && (
        <Field label="Create weekly copies" hint="1 = just this date. 8 = this date + the next 7 weeks.">
          <input name="repeat_weeks" type="number" min={1} max={26} defaultValue={1} className={input} />
        </Field>
      )}
      <label className="flex min-h-11 items-center gap-2 text-sm font-medium sm:col-span-2">
        <input name="beginner_friendly" type="checkbox" defaultChecked={event?.beginner} className="h-5 w-5" />
        Beginner friendly (loaner decks, rules taught)
      </label>
      <div className="sm:col-span-2">
        <Field label="Details" hint="What to bring, deck rental, prize support...">
          <textarea name="description" rows={4} defaultValue={event?.description} className={input} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <button className={btn}>{event ? "Save changes" : "Add event"}</button>
      </div>
    </form>
  );
}
