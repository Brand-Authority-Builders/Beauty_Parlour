
import { Suspense } from "react";
import { notFound } from "next/navigation";

import HeroSection from "@/components/HeroSection";
import ReviewsSection from "@/components/ReviewsSection";
import SalonHighlightsSection from "@/components/SalonHighlightsSection";
import ServiceDetailsSection from "@/components/ServiceDetailsSection";
import FAQSection from "@/components/FAQSection";

type Service = {
  id: string;
  name: string;
  title: string;
  description: string;
  page: string[];
  icon?: string;
  items: string[];
  image?: string;
  alt?: string;
};

type ServicesResponse = {
  success: boolean;
  count: number;
  data: Service[];
};

function createSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function getServiceBySlug(
  slug: string,
): Promise<Service | undefined> {
  const backendUrl = (
    process.env.BACKEND_API_URL || "http://localhost:4000"
  ).replace(/\/+$/, "");

  const response = await fetch(`${backendUrl}/api/services`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch services: ${response.status}`,
    );
  }

  const result: ServicesResponse = await response.json();

  if (!result.success || !Array.isArray(result.data)) {
    throw new Error("Invalid services API response");
  }

  return result.data.find(
    (service) => createSlug(service.name) === slug,
  );
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

function ServicePageFallback() {
  return (
    <main className="min-h-screen bg-[#100e0b] text-white">
      <div className="min-h-40" />
    </main>
  );
}

async function ServicePageContent({ params }: PageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="bg-[#100e0b] text-white">
      <Suspense fallback={<div className="min-h-40" />}>
        <HeroSection page="home" />
      </Suspense>

      <Suspense fallback={<div className="min-h-40" />}>
        <ReviewsSection />
      </Suspense>

      <ServiceDetailsSection service={service} />

      <Suspense fallback={<div className="min-h-40" />}>
        <SalonHighlightsSection />
      </Suspense>

      <Suspense fallback={<div className="min-h-40" />}>
        <FAQSection page={slug} />
      </Suspense>
    </main>
  );
}

export default function ServicePage({ params }: PageProps) {
  return (
    <Suspense fallback={<ServicePageFallback />}>
      <ServicePageContent params={params} />
    </Suspense>
  );
}
