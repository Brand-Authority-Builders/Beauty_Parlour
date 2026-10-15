import { Suspense } from "react";

import HairHero from "@/components/hair/HairHero";
import HairReviewsSection from "@/components/hair/HairReviewsSection";
import HairTeamStatsSection from "@/components/hair/HairTeamStatsSection";
import HairHighlightSection from "@/components/hair/HairHighlightSection";
import HairFAQSection from "@/components/hair/HairFAQSection";
import ServicesLoader from "@/components/ServicesLoader";

export default function HairPage() {
  return (
    <main className="bg-[#100e0b] text-white">
      <HairHero />

      <HairReviewsSection />

      <Suspense
        fallback={
          <p className="py-12 text-center text-gray-500">
            Loading hair services...
          </p>
        }
      >
        <ServicesLoader
          page="hair"
          heading="Hair Services"
          description="Discover professional haircuts, styling, coloring, and hair care treatments at Rita's Beauty World."
        />
      </Suspense>

      <HairTeamStatsSection />

      <HairHighlightSection />

      <HairFAQSection />
    </main>
  );
}