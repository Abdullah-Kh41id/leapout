"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addItineraryItem,
  loadItineraryItems,
  sortItineraryDone,
  sortItineraryUpcoming,
  updateItineraryItem,
} from "@/lib/itineraryStorage";
import type { ItineraryItem } from "@/lib/itineraryTypes";
import ItineraryList from "./ItineraryList";
import PlanLeapModal from "./PlanLeapModal";

export default function ItineraryPageClient() {
  const [items, setItems] = useState<ItineraryItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    setItems(loadItineraryItems());
    setHydrated(true);
  }, []);

  const upcoming = useMemo(
    () => sortItineraryUpcoming(items.filter((item) => !item.done)),
    [items]
  );
  const done = useMemo(() => sortItineraryDone(items.filter((item) => item.done)), [items]);
  const upcomingCount = upcoming.length;

  const handleSave = useCallback((item: ItineraryItem) => {
    setItems(addItineraryItem(item));
  }, []);

  const handleToggleDone = useCallback((id: string) => {
    const current = loadItineraryItems().find((item) => item.id === id);
    if (!current) return;
    setItems(updateItineraryItem(id, { done: !current.done }));
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-ink-border bg-gradient-to-br from-ink-raised to-ink px-5 py-5 animate-fade-up">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mist">Your plans</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <p className="font-display text-4xl font-bold tracking-tight text-white">
            <span className="text-ember">{hydrated ? upcomingCount : "–"}</span>
            <span className="ml-2 text-xl font-semibold text-mist-bright">upcoming</span>
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="shrink-0 rounded-2xl bg-ember px-4 py-3 text-sm font-bold text-ink shadow-glow transition hover:bg-ember-soft active:scale-95"
          >
            + Plan a Leap
          </button>
        </div>
        <p className="mt-3 text-sm text-mist">Pick a day, get outside, then mark it done.</p>
      </section>

      {!hydrated ? (
        <div className="py-20 text-center text-sm text-mist-soft">Loading your itinerary…</div>
      ) : items.length === 0 ? (
        <section className="flex min-h-[45dvh] flex-col items-center justify-center rounded-3xl border border-dashed border-ink-border bg-ink-soft/60 px-6 py-16 text-center animate-fade-up">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-ember-muted text-ember">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M8 3v4M16 3v4M4 10h16" strokeLinecap="round" />
            </svg>
          </div>
          <h2 className="font-display text-2xl font-bold text-white">No plans yet</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mist">
            Plan your first leap outside the house
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-6 rounded-2xl bg-ember px-5 py-3 text-sm font-bold text-ink transition hover:bg-ember-soft active:scale-95"
          >
            + Plan a Leap
          </button>
        </section>
      ) : (
        <ItineraryList upcoming={upcoming} done={done} onToggleDone={handleToggleDone} />
      )}

      <PlanLeapModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} />
    </div>
  );
}
