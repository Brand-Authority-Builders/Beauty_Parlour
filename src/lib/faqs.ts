export type FAQ = {
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: "general" | "services" | "booking" | "policies";
  label: string;
  faqs: FAQ[];
};

export type FAQPageData = {
  page: "home" | "facial" | "makeup" | "hair";
  description: string;
  categories: FAQCategory[];
};

type FAQApiResponse = {
  success: boolean;
  data: FAQPageData;
};

const API_URL = process.env.BACKEND_API_URL;

export async function getFAQs(
  page: FAQPageData["page"],
): Promise<FAQPageData> {
  if (!API_URL) {
    throw new Error("BACKEND_API_URL is not configured");
  }

  const response = await fetch(
    `${API_URL}/api/faqs/${page}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch FAQs for ${page}: ${response.status}`,
    );
  }

  const result: FAQApiResponse = await response.json();

  if (!result.success) {
    throw new Error(`The FAQ API returned an error for ${page}`);
  }

  console.log(
    `[SSR] Received FAQs for "${page}" from the backend`,
  );

  return result.data;
}