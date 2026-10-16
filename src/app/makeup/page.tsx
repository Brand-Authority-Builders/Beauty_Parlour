import { Suspense } from "react";

import ServicesLoader from "@/components/ServicesLoader";
import FAQSection from "@/components/FAQSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import SalonHighlightsSection from "@/components/SalonHighlightsSection";
import ReviewsSection from "@/components/ReviewsSection";
import HeroSection from "@/components/HeroSection";




export default function MakeupPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080807] text-white">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_65%_40%,rgba(120,75,30,0.15),transparent_50%)]" />

      <Suspense fallback={<div className="min-h-40" />}>
                          <HeroSection page="makeup" />
                        </Suspense>

      <Suspense fallback={<div className="min-h-40" />}>
                    <ReviewsSection />
                  </Suspense>
                  

      <Suspense
        fallback={
          <p className="py-12 text-center text-gray-500">
            Loading makeup services...
          </p>
        }
      >
        <ServicesLoader
          page="makeup"
          heading="Makeup Services"
          description="Discover professional bridal, party, engagement, and special occasion makeup services at Rita's Beauty World."
        />
      </Suspense>

      <Suspense fallback={<div className="min-h-40" />}>
                    <SalonHighlightsSection />
            </Suspense>



      <Suspense fallback={<div className="min-h-40" />}>
        <WhyChooseUsSection page="makeup" />
      </Suspense>



      <Suspense fallback={<div className="min-h-40" />}>
        <FAQSection page="makeup" />
      </Suspense>
    </main>
  );
}