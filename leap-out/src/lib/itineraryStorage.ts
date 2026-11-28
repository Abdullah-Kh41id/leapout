import { ITINERARY_STORAGE_KEY, type ItineraryItem } from "./itineraryTypes";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadItineraryItems(): ItineraryItem[] {
  if (!canUseStorage()) return [];

  try {
    const raw = window.localStorage.getItem(ITINERARY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ItineraryItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        typeof item.category === "string" &&
        typeof item.date === "string" &&
        typeof item.done === "boolean" &&
        typeof item.createdAt === "number"
    );
  } catch {
    return [];
  }
}

export function saveItineraryItems(items: ItineraryItem[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(ITINERARY_STORAGE_KEY, JSON.stringify(items));
}

export function addItineraryItem(item: ItineraryItem): ItineraryItem[] {
  const next = [item, ...loadItineraryItems()];
  saveItineraryItems(next);
  return next;
}

export function updateItineraryItem(
  id: string,
  patch: Partial<Pick<ItineraryItem, "done" | "title" | "note" | "date" | "time" | "category">>
): ItineraryItem[] {
  const next = loadItineraryItems().map((item) => (item.id === id ? { ...item, ...patch } : item));
  saveItineraryItems(next);
  return next;
}

export function createItineraryId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `plan-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/** Sort key: date + optional time for chronological ordering */
export function itinerarySortKey(item: ItineraryItem) {
  return `${item.date}T${item.time || "99:99"}`;
}

export function sortItineraryUpcoming(items: ItineraryItem[]) {
  return [...items].sort((a, b) => {
    const key = itinerarySortKey(a).localeCompare(itinerarySortKey(b));
    if (key !== 0) return key;
    return a.createdAt - b.createdAt;
  });
}

export function sortItineraryDone(items: ItineraryItem[]) {
  return [...items].sort((a, b) => {
    const key = itinerarySortKey(b).localeCompare(itinerarySortKey(a));
    if (key !== 0) return key;
    return b.createdAt - a.createdAt;
  });
}
