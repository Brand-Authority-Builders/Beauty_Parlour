
import { Suspense } from "react";
import { getReviews } from "@/lib/reviews";
import ReviewsContent from "./ReviewsContent";

async function ReviewsDataSection() {
  const data = await getReviews();

  return <ReviewsContent data={data} />;
}

export default function ReviewsSection() {
  return (
    <Suspense fallback={<div className="min-h-[500px] bg-white" />}>
      <ReviewsDataSection />
    </Suspense>
  );
}
