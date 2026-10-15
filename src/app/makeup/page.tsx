import { Suspense } from "react";

import MakeupHero from "@/components/makeup/MakeupHero";
import BestMakeupArtist from "@/components/makeup/BestMakeupArtist";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import MakeupFAQSection from "@/components/makeup/MakeupFAQSection";
import ServicesLoader from "@/components/ServicesLoader";
import MakeupReviewSection from "@/components/makeup/MakeupReviewSection";

export default function MakeupPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080807] text-white">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_65%_40%,rgba(120,75,30,0.15),transparent_50%)]" />

      <MakeupHero />

      <MakeupReviewSection />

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

      <BestMakeupArtist />

      <WhyChooseUsSection />

      <MakeupFAQSection />
    </main>
  );
}