"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Legacy /saved route — Itinerary replaced Saved. */
export default function SavedRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/itinerary");
  }, [router]);

  return (
    <main className="flex min-h-[40dvh] items-center justify-center text-sm text-mist">
      Opening itinerary…
    </main>
  );
}
