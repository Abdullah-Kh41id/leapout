import SiteHeader from "@/components/SiteHeader";
import ItineraryPageClient from "@/components/itinerary/ItineraryPageClient";

export default function ItineraryPage() {
  return (
    <main>
      <SiteHeader compact />
      <ItineraryPageClient />
    </main>
  );
}
