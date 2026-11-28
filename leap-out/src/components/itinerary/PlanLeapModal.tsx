"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { createItineraryId } from "@/lib/itineraryStorage";
import {
  ITINERARY_CATEGORIES,
  type ItineraryCategory,
  type ItineraryItem,
} from "@/lib/itineraryTypes";
import { toDateKey } from "@/lib/streak";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (item: ItineraryItem) => void;
};

export default function PlanLeapModal({ open, onClose, onSave }: Props) {
  const titleId = useId();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ItineraryCategory>("Hiking");
  const [date, setDate] = useState(() => toDateKey());
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTitle("");
    setCategory("Hiking");
    setDate(toDateKey());
    setTime("");
    setNote("");
    setError(null);
    setSaving(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Give this plan a title.");
      return;
    }
    if (!date) {
      setError("Pick a date.");
      return;
    }

    setSaving(true);
    const item: ItineraryItem = {
      id: createItineraryId(),
      title: title.trim(),
      category,
      date,
      time: time || undefined,
      note: note.trim() || undefined,
      done: false,
      createdAt: Date.now(),
    };
    onSave(item);
    setSaving(false);
    onClose();
  }

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button type="button" className="absolute inset-0 bg-black/75 backdrop-blur-sm" aria-label="Close" onClick={onClose} />

      <div className="relative z-10 flex max-h-[min(92dvh,720px)] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-ink-border bg-ink-soft shadow-card animate-fade-up sm:rounded-3xl">
        <div className="flex items-center justify-between gap-3 border-b border-ink-border/70 px-5 py-4">
          <h2 id={titleId} className="font-display text-xl font-bold text-white">
            Plan a Leap
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1.5 text-sm text-mist hover:bg-ink-raised hover:text-white"
          >
            Close
          </button>
        </div>

        <form className="flex min-h-0 flex-1 flex-col" onSubmit={handleSubmit}>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
            <div>
              <label htmlFor="plan-title" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                Activity title
              </label>
              <input
                id="plan-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={80}
                placeholder="e.g. Rivington Pike walk"
                className="w-full rounded-xl border border-ink-border bg-ink px-4 py-3 text-sm text-white outline-none placeholder:text-mist-soft focus:border-ember/60"
                required
              />
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-mist">Category</p>
              <div className="flex flex-wrap gap-2">
                {ITINERARY_CATEGORIES.map((item) => {
                  const active = item === category;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCategory(item)}
                      className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                        active
                          ? "bg-ember text-ink"
                          : "bg-ink text-mist-bright ring-1 ring-ink-border hover:ring-mist-soft/40"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="plan-date" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                  Date
                </label>
                <input
                  id="plan-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value || toDateKey())}
                  className="w-full rounded-xl border border-ink-border bg-ink px-4 py-3 text-sm text-white outline-none focus:border-ember/60 [color-scheme:dark]"
                  required
                />
              </div>
              <div>
                <label htmlFor="plan-time" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                  Time <span className="normal-case tracking-normal text-mist-soft">(optional)</span>
                </label>
                <input
                  id="plan-time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-ink-border bg-ink px-4 py-3 text-sm text-white outline-none focus:border-ember/60 [color-scheme:dark]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="plan-note" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-mist">
                Note <span className="normal-case tracking-normal text-mist-soft">(optional)</span>
              </label>
              <textarea
                id="plan-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={280}
                rows={3}
                placeholder="Meet at the car park, bring boots…"
                className="w-full resize-none rounded-xl border border-ink-border bg-ink px-4 py-3 text-sm text-white outline-none placeholder:text-mist-soft focus:border-ember/60"
              />
            </div>

            {error && <p className="text-sm text-ember-soft">{error}</p>}
          </div>

          <div
            className="shrink-0 border-t border-ink-border/70 bg-ink-soft px-5 pt-3"
            style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
          >
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-2xl bg-ember py-3.5 text-sm font-bold text-ink transition hover:bg-ember-soft active:scale-[0.98] disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save Plan"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
