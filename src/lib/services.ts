
import "server-only";

import type { Service } from "@/types/service";

type ServicesApiResponse = {
  success: boolean;
  page?: string;
  count: number;
  data: Service[];
};

const validPages = ["home", "facial", "hair", "makeup"] as const;

type ServicePage = (typeof validPages)[number];

export async function getServices(
  page: ServicePage
): Promise<Service[]> {
  const baseUrl = process.env.BACKEND_API_URL;

  if (!baseUrl) {
    throw new Error("BACKEND_API_URL is not configured");
  }

  const response = await fetch(
    `${baseUrl}/api/services/${page}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${page} services. Status: ${response.status}`
    );
  }

  const result =
    (await response.json()) as ServicesApiResponse;

    console.log(
    `[SSR] Received ${result.data.length} services for "${page}"`,
    result.data.map((service) => service.name)
    );

  if (
    !result.success ||
    !Array.isArray(result.data)
  ) {
    throw new Error("Invalid services API response");
  }

  return result.data;
}
