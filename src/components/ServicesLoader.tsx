import ServicesSection from "@/components/ServicesSection";
import { getServices, type ServicePage } from "@/lib/services";
import type { Service } from "@/types/service";

type ServicesLoaderProps = {
  page: ServicePage;
  heading?: string;
  description?: string;
};

export default async function ServicesLoader({
  page,
  heading,
  description,
}: ServicesLoaderProps) {
  let services: Service[] = [];

  try {
    services = await getServices(page);
  } catch (error) {
    console.error(`[SSR] Failed to load "${page}" services`, error);
  }

  return (
    <ServicesSection
      services={services}
      heading={heading}
      description={description}
    />
  );
}