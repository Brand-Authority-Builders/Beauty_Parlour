import { Suspense } from "react";

import SalonHighlightsSection from "@/components/SalonHighlightsSection";
import ServicesLoader from "@/components/ServicesLoader";
import FAQSection from "@/components/FAQSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import ReviewsSection from "@/components/ReviewsSection";
import HeroSection from "@/components/HeroSection";




export default function HairPage() {
  return (
    <main className="bg-[#100e0b] text-white">
      <Suspense fallback={<div className="min-h-40" />}>
                    <HeroSection page="hair" />
                  </Suspense>


      <Suspense fallback={<div className="min-h-40" />}>
              <ReviewsSection />
            </Suspense>

            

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



      <Suspense fallback={<div className="min-h-40" />}>
              <SalonHighlightsSection />
      </Suspense>



      <Suspense fallback={<div className="min-h-40" />}>
        <WhyChooseUsSection page="hair" />
      </Suspense>

      <Suspense fallback={<div className="min-h-40" />}>
        <FAQSection page="hair" />
      </Suspense>
    </main>
  );
}