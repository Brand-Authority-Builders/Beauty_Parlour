
import { Suspense } from "react";

import ServicesLoader from "@/components/ServicesLoader";
import FAQSection from "@/components/FAQSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import SalonHighlightsSection from "@/components/SalonHighlightsSection";
import ReviewsSection from "@/components/ReviewsSection";
import HeroSection from "@/components/HeroSection";
import AppointmentModal from "@/components/AppointmentModal";
import WhoWeServeSection from "@/components/WhoWeServeSection";
import PricingAndPaymentSection from "@/components/PricingAndPaymentSection";

export default function HomePage() {
  return (
    <>
      {/* Hero section */}
      <Suspense fallback={<div className="min-h-40" />}>
        <HeroSection page="home" />
      </Suspense>

      {/* Appointment form directly below the hero */}
      {/* <AppointmentModal /> */}

      {/* Customer reviews */}
      <Suspense fallback={<div className="min-h-40" />}>
        <ReviewsSection />
      </Suspense>

      {/* Services */}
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
        <PricingAndPaymentSection />
      </Suspense>


      {/* Employees / salon highlights */}
      <Suspense fallback={<div className="min-h-40" />}>
        <SalonHighlightsSection />
      </Suspense>

      {/* Why choose us */}
      <Suspense fallback={<div className="min-h-40" />}>
        <WhyChooseUsSection page="home" />
      </Suspense>

      <Suspense fallback={<div className="min-h-40" />}>
        <WhoWeServeSection />
      </Suspense>

      

      {/* Frequently asked questions */}
      <Suspense fallback={<div className="min-h-40" />}>
        <FAQSection page="home" />
      </Suspense>
    </>
  );
}
