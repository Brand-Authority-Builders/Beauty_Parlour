
export type Page = "home" | "facial" | "makeup" | "hair";

export type WhyChooseUsReason = {
  title: string;
  icon: string;
  description: string;
  image: string;
  alt: string;
  visualTitle: string;
  visualDescription: string;
};

export type WhyChooseUsBenefit = {
  icon: string;
  label: string;
};

export type WhyChooseUsData = {
  page: Page;
  heading: string;
  description: string;
  defaultImage: string;
  defaultAlt: string;
  defaultVisualTitle: string;
  defaultVisualDescription: string;
  reasons: WhyChooseUsReason[];
  benefits: WhyChooseUsBenefit[];
};

type ApiResponse = {
  success: boolean;
  data: WhyChooseUsData;
};

const API_URL = process.env.BACKEND_API_URL;

export async function getWhyChooseUs(
  page: Page,
): Promise<WhyChooseUsData> {
  if (!API_URL) {
    throw new Error("BACKEND_API_URL is not configured");
  }

  const response = await fetch(
    `${API_URL}/api/why-choose-us/${page}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch Why Choose Us data for ${page}: ${response.status}`,
    );
  }

  const result: ApiResponse = await response.json();

  if (!result.success) {
    throw new Error(
      `Why Choose Us API returned an error for ${page}`,
    );
  }

  console.log(
    `[SSR] Received Why Choose Us data for "${page}"`,
  );

  return result.data;
}
