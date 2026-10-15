
import { Suspense } from "react";

import FacialHero from "@/components/facial/FacialHero";
import FacialReviews from "@/components/facial/FacialReviews";
import FacialFAQSection from "@/components/facial/FacialFAQSection";
import ServicesLoader from "@/components/ServicesLoader";

export default function FacialPage() {
  return (
    <main>
      <FacialHero />

      <FacialReviews />

      <Suspense
        fallback={
          <p className="py-12 text-center text-gray-500">
            Loading facial services...
          </p>
        }
      >
        <ServicesLoader
          page="facial"
          heading="Facial Services"
          description="Discover personalized facial and skincare treatments at Rita's Beauty World."
        />
      </Suspense>

      <FacialFAQSection />
    </main>
  );
}
