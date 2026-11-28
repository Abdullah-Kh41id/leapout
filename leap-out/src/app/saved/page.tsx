import { redirect } from "next/navigation";

/** Legacy /saved route — Itinerary replaced Saved. */
export default function SavedRedirectPage() {
  redirect("/itinerary");
}
