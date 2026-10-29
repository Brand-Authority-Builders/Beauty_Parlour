
export type FAQ = {
  question: string;
  answer: string;
};

export type FAQCategory = {
  id: string;
  label: string;
  faqs: FAQ[];
};

export type FAQPageData = {
  page: string;
  description: string;
  categories: FAQCategory[];
};

type FAQApiResponse = {
  success: boolean;
  message?: string;
  data?: FAQPageData;
};

const API_URL = process.env.BACKEND_API_URL?.replace(/\/+$/, "");

export async function getFAQs(
  page: string,
): Promise<FAQPageData | null> {
  if (!API_URL) {
    throw new Error("BACKEND_API_URL is not configured");
  }

  const slug = page.toLowerCase().trim();

  const response = await fetch(
    `${API_URL}/api/faqs/${encodeURIComponent(slug)}`,
    {
      cache: "no-store",
    },
  );

  // No FAQ record exists for this page.
  if (response.status === 404) {
    console.log(`[SSR] No FAQs found for "${slug}". Hiding FAQ section.`);
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch FAQs for "${slug}": ${response.status}`,
    );
  }

  const result: FAQApiResponse = await response.json();

  if (!result.success || !result.data) {
    throw new Error(`Invalid FAQ API response for "${slug}"`);
  }

  console.log(`[SSR] Received FAQs for "${slug}" from the backend`);

  return result.data;
}
