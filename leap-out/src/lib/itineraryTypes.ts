/**
 * Itinerary plan shape.
 * Maps cleanly to a future Supabase `leap_plans` table:
 * - id -> uuid
 * - title / category / note -> text
 * - date -> date, time -> time (nullable)
 * - done -> boolean
 * - createdAt -> timestamptz (ms epoch locally)
 */
export const ITINERARY_CATEGORIES = ["Martial Arts", "Hiking", "Running", "Other"] as const;

export type ItineraryCategory = (typeof ITINERARY_CATEGORIES)[number];

export type ItineraryItem = {
  id: string;
  title: string;
  category: ItineraryCategory;
  date: string; // YYYY-MM-DD
  time?: string; // HH:MM
  note?: string;
  done: boolean;
  createdAt: number;
};

export const ITINERARY_STORAGE_KEY = "leap-out:itinerary:v1";
