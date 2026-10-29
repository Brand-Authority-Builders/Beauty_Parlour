
import { Suspense } from "react";
import { getSalonHighlights } from "@/lib/salonHighlights";
import SalonHighlightsContent from "./SalonHighlightsContent";

async function SalonHighlightsDataSection() {
  const data = await getSalonHighlights();

  return <SalonHighlightsContent data={data} />;
}

export default function SalonHighlightsSection() {
  return (
    <Suspense fallback={<div className="min-h-40" />}>
      <SalonHighlightsDataSection />
    </Suspense>
  );
}
