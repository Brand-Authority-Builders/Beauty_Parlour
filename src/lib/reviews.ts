
export type Review = {
  initials: string;
  name: string;
  text: string;
  rating: number;
};

export type ReviewsData = {
  heading: string;
  description: string;
  googleReviews: Review[];
  videoReviews: Review[];
};

type ReviewsApiResponse = {
  success: boolean;
  data: ReviewsData;
};

export async function getReviews(): Promise<ReviewsData> {
  const backendUrl = process.env.BACKEND_API_URL;
  if (!backendUrl) throw new Error("BACKEND_API_URL is not configured");

  const response = await fetch(`${backendUrl}/api/reviews`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch reviews: ${response.status}`
    );
  }

  const result: ReviewsApiResponse = await response.json();

  if (
    !result.success ||
    !result.data ||
    !Array.isArray(result.data.googleReviews) ||
    !Array.isArray(result.data.videoReviews)
  ) {
    throw new Error("Invalid reviews API response");
  }

  console.log(
    `[SSR] Received ${result.data.googleReviews.length} Google reviews and ${result.data.videoReviews.length} video reviews`
  );

  return result.data;
}
