
import { Suspense } from "react";

import ReviewsSection from "@/components/home/ReviewsSection";
import SalonHighlightsSection from "@/components/home/SalonHighlightsSection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import FAQSection from "@/components/home/FAQSection";
import HomeHero from "@/components/home/HomeHero";
import ServicesLoader from "@/components/ServicesLoader";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ReviewsSection />

      <Suspense
        fallback={
          <p className="py-12 text-center text-gray-500">
            Loading services...
          </p>
        }
      >
        <ServicesLoader page="home" />
      </Suspense>

      <SalonHighlightsSection />
      <WhyChooseUsSection />
      <FAQSection />
    </>
  );
}
