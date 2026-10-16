
import { Suspense } from "react";

import SalonHighlightsSection from "@/components/SalonHighlightsSection";
import ServicesLoader from "@/components/ServicesLoader";
import FAQSection from "@/components/FAQSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import HeroSection from "@/components/HeroSection";


export default function FacialPage() {
  return (
    <main>
      
      <Suspense fallback={<div className="min-h-40" />}>
              <HeroSection page="facial" />
            </Suspense>



      <Suspense fallback={<div className="min-h-40" />}>
                          <SalonHighlightsSection />
                  </Suspense>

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

      <Suspense fallback={<div className="min-h-40" />}>
        <WhyChooseUsSection page="facial" />
      </Suspense>

      <Suspense fallback={<div className="min-h-40" />}>
        <FAQSection page="facial" />
      </Suspense>
    </main>
  );
}
