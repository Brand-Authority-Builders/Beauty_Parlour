
import ServicesSection from "@/components/ServicesSection";
import { getServices } from "@/lib/services";
import type { Service } from "@/types/service";

type ServicesLoaderProps = {
  page: "home" | "facial" | "hair" | "makeup";
  heading?: string;
  description?: string;
};

export default async function ServicesLoader({
  page,
  heading,
  description,
}: ServicesLoaderProps) {
  const services: Service[] = await getServices(page);

  return (
    <ServicesSection
      services={services}
      heading={heading}
      description={description}
    />
  );
}
