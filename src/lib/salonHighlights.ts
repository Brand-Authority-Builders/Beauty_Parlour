export type Employee = {
  name: string;
  role: string;
  image: string;
  experience: string;
  specialty: string;
  passion: string;
};

export type SalonStatistic = {
  value: string;
  label: string;
  icon: string;
  description: string;
};

export type SalonHighlightsData = {
  headingFirstLine: string;
  headingSecondLine: string;
  tagline: string;
  description: string;
  team: Employee[];
  statistics: SalonStatistic[];
};

type ApiResponse = {
  success: boolean;
  data: SalonHighlightsData;
};

export async function getSalonHighlights(): Promise<SalonHighlightsData> {
  const backendUrl = process.env.BACKEND_API_URL;
  if (!backendUrl) throw new Error("BACKEND_API_URL is not configured");

  const response = await fetch(
    `${backendUrl}/api/salon-highlights`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch salon highlights: ${response.status}`
    );
  }

  const result: ApiResponse = await response.json();

  if (!result.success || !result.data) {
    throw new Error("Invalid salon highlights API response");
  }

  console.log("[SSR] Received salon highlights from the backend");

  return result.data;
}
