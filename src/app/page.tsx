
import { Suspense } from "react";

import ServicesLoader from "@/components/ServicesLoader";
import FAQSection from "@/components/FAQSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import SalonHighlightsSection from "@/components/SalonHighlightsSection";
import ReviewsSection from "@/components/ReviewsSection";
import HeroSection from "@/components/HeroSection";


export default function HomePage() {
  if (typeof window === 'undefined') {
  // 🏢 Running on the SERVER (SSR)
  console.log("This code is running on the server.");
} else {
  // 🌐 Running on the CLIENT (Browser)
  console.log("This code is running in the browser.");
}
  return (
    <>
     
      <Suspense fallback={<div className="min-h-40" />}>
        <HeroSection page="home" />
      </Suspense>
      

      <Suspense fallback={<div className="min-h-40" />}>
        <ReviewsSection />
      </Suspense>



      <Suspense
        fallback={
          <p className="py-12 text-center text-gray-500">
            Loading services...
          </p>
        }
      >
        <ServicesLoader page="home" />
      </Suspense>

      


      <Suspense fallback={<div className="min-h-40" />}>
        <SalonHighlightsSection />
      </Suspense>



      <Suspense fallback={<div className="min-h-40" />}>
        <WhyChooseUsSection page="home" />
      </Suspense>



      <Suspense fallback={<div className="min-h-40" />}>
        <FAQSection page="home" />
      </Suspense>
    </>
  );
}
