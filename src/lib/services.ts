import "server-only";

import type { Service, SubService } from "@/types/service";

export const validPages = ["home", "facial", "hair", "makeup"] as const;
export type ServicePage = (typeof validPages)[number];

type ServicesApiResponse = {
  success: boolean;
  page?: string;
  count: number;
  data: Service[];
};

type ServiceTreeResponse = {
  success: boolean;
  data?: {
    id: string;
    name: string;
    title: string;
    description: string;
    subServices: SubService[];
  };
  message?: string;
};

// Change to `{ cache: "no-store" }` if you need live data on every request.
const FETCH_OPTIONS = { next: { revalidate: 300 } } as const;

function getBaseUrl(): string {
  const baseUrl = process.env.BACKEND_API_URL;

  if (!baseUrl) {
    throw new Error("BACKEND_API_URL is not configured");
  }

  return baseUrl.replace(/\/+$/, "");
}

async function getServiceTree(
  baseUrl: string,
  service: Service
): Promise<Service> {
  try {
    const response = await fetch(
      `${baseUrl}/api/services/${encodeURIComponent(service.id)}/tree`,
      FETCH_OPTIONS
    );

    if (!response.ok) {
      throw new Error(`Tree request failed: ${response.status}`);
    }

    const tree = (await response.json()) as ServiceTreeResponse;

    if (!tree.success || !tree.data) {
      throw new Error(tree.message || "Invalid tree response");
    }

    return { ...service, subcategories: tree.data.subServices ?? [] };
  } catch (error) {
    console.error(`[SSR] Tree failed for "${service.id}"`, error);
    // Still render the base service info if one tree fails
    return service;
  }
}

/**
 * Fetches the services for a page AND the full subservice tree of every
 * service (in parallel), so all content is present in the server HTML.
 */
export async function getServices(page: ServicePage): Promise<Service[]> {
  const baseUrl = getBaseUrl();

  const response = await fetch(`${baseUrl}/api/services/${page}`, FETCH_OPTIONS);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${page} services. Status: ${response.status}`
    );
  }

  const result = (await response.json()) as ServicesApiResponse;

  if (!result.success || !Array.isArray(result.data)) {
    throw new Error("Invalid services API response");
  }

  return Promise.all(
    result.data.map((service) => getServiceTree(baseUrl, service))
  );
}