
export type ServiceTableRow = {
  category: string;
  services: string[];
};

export type HeroData = {
  headingLines: string[];
  description: string[];
  serviceTable?: ServiceTableRow[] | null;
  imageUrl: string;
  rating: string;
  reviewCount: string;
  reviewerInitials: string[];
};

export type HeroPage = "home" | "hair" | "facial" | "makeup";

type HeroApiResponse = {
  success: boolean;
  data: HeroData;
};

export async function getHero(page: HeroPage): Promise<HeroData> {
  const backendUrl = process.env.BACKEND_API_URL;
  if (!backendUrl) throw new Error("BACKEND_API_URL is not configured");

  const response = await fetch(
    `${backendUrl}/api/heroes/${page}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch hero content for "${page}": ${response.status}`
    );
  }

  const result: HeroApiResponse = await response.json();

  if (
    !result.success ||
    !result.data ||
    !Array.isArray(result.data.headingLines) ||
    !Array.isArray(result.data.description)
  ) {
    throw new Error(`Invalid hero API response for "${page}"`);
  }

  console.log(`[SSR] Received hero content for "${page}"`);

  return result.data;
}
