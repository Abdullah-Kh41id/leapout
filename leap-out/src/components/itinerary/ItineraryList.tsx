"use client";

import type { ItineraryItem } from "@/lib/itineraryTypes";
import { formatLogDateLabel } from "@/lib/streak";

type Props = {
  upcoming: ItineraryItem[];
  done: ItineraryItem[];
  onToggleDone: (id: string) => void;
};

function formatTime(time?: string) {
  if (!time) return null;
  const [h, m] = time.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return time;
  const date = new Date();
  date.setHours(h, m, 0, 0);
  return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

function PlanCard({
  item,
  index,
  onToggleDone,
}: {
  item: ItineraryItem;
  index: number;
  onToggleDone: (id: string) => void;
}) {
  const timeLabel = formatTime(item.time);

  return (
    <article
      className={`rounded-2xl border border-ink-border bg-ink-raised p-4 transition animate-fade-up ${
        item.done ? "opacity-70" : "hover:border-ember/30"
      }`}
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggleDone(item.id)}
          aria-pressed={item.done}
          aria-label={item.done ? "Mark as not done" : "Mark as done"}
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition active:scale-95 ${
            item.done
              ? "border-ember bg-ember text-ink"
              : "border-ink-border bg-ink text-transparent hover:border-ember/60"
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M5 12.5 10 17l9-10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-ember-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ember">
              {item.category}
            </span>
            <span className="text-xs text-mist-soft">
              {formatLogDateLabel(item.date)}
              {timeLabel ? ` · ${timeLabel}` : ""}
            </span>
          </div>
          <h3
            className={`mt-1.5 font-display text-base font-bold text-white ${
              item.done ? "line-through decoration-mist-soft/60" : ""
            }`}
          >
            {item.title}
          </h3>
          {item.note && <p className="mt-1 text-sm leading-relaxed text-mist">{item.note}</p>}
          <button
            type="button"
            onClick={() => onToggleDone(item.id)}
            className={`mt-3 text-xs font-semibold tracking-wide transition ${
              item.done ? "text-mist-soft hover:text-mist-bright" : "text-ember hover:text-ember-soft"
            }`}
          >
            {item.done ? "Undo" : "Mark done"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ItineraryList({ upcoming, done, onToggleDone }: Props) {
  return (
    <div className="space-y-8">
      {upcoming.length > 0 && (
        <section>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-white">Upcoming</h2>
            <p className="text-xs text-mist-soft">
              {upcoming.length} {upcoming.length === 1 ? "plan" : "plans"}
            </p>
          </div>
          <div className="space-y-3">
            {upcoming.map((item, index) => (
              <PlanCard key={item.id} item={item} index={index} onToggleDone={onToggleDone} />
            ))}
          </div>
        </section>
      )}

      {done.length > 0 && (
        <section>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-white">Done</h2>
            <p className="text-xs text-mist-soft">
              {done.length} {done.length === 1 ? "leap" : "leaps"}
            </p>
          </div>
          <div className="space-y-3">
            {done.map((item, index) => (
              <PlanCard key={item.id} item={item} index={index} onToggleDone={onToggleDone} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
