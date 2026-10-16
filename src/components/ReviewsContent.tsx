
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Review, ReviewsData } from "@/lib/reviews";

type Props = {
  data: ReviewsData;
};

function ReviewCard({ review }: { review: Review }) {
  const rating = Math.max(0, Math.min(5, review.rating));

  return (
    <article className="flex h-full min-h-[390px] flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_3px_12px_rgba(0,0,0,0.07)] sm:p-8">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d81b60] to-[#a50050] text-xl font-bold text-white">
          {review.initials}
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-950">
            {review.name}
          </h3>
          <p className="mt-1 text-sm text-gray-600">
            Google Reviewer
          </p>
        </div>
      </div>

      <div
        className="mt-7 flex gap-1 text-[#c2185b]"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-5 w-5 ${
              index < rating ? "fill-current" : "fill-none"
            }`}
            strokeWidth={1}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="mt-4 flex-1 text-[15px] leading-[1.75] text-gray-900 sm:text-base">
        {review.text}
      </p>
    </article>
  );
}

export default function ReviewsContent({ data }: Props) {
  const [activeTab, setActiveTab] = useState<"google" | "video">(
    "google"
  );
  const [startIndex, setStartIndex] = useState(0);

  const reviews =
    activeTab === "google"
      ? data.googleReviews
      : data.videoReviews;

  const maxStart = Math.max(0, reviews.length - 3);
  const safeStartIndex = Math.min(startIndex, maxStart);
  const visibleReviews = reviews.slice(
    safeStartIndex,
    safeStartIndex + 3
  );

  const progress =
    maxStart === 0 ? 100 : (safeStartIndex / maxStart) * 100;

  function changeTab(tab: "google" | "video") {
    setActiveTab(tab);
    setStartIndex(0);
  }

  function previous() {
    setStartIndex((current) => Math.max(0, current - 1));
  }

  function next() {
    setStartIndex((current) => Math.min(maxStart, current + 1));
  }

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-white px-5 py-16 text-gray-950 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1370px]">
        <header className="text-center">
          <h2
            id="reviews-heading"
            className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-4xl font-bold leading-tight tracking-tight text-transparent sm:text-5xl lg:text-[64px]"
          >
            {data.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-[1000px] text-base leading-relaxed text-gray-600 sm:text-lg lg:text-[21px]">
            {data.description}
          </p>
        </header>

        <div className="mt-12 border-b border-gray-300">
          <div
            className="flex justify-center gap-8 sm:gap-12"
            role="tablist"
            aria-label="Review types"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "google"}
              aria-controls="reviews-panel"
              onClick={() => changeTab("google")}
              className={`border-b-4 px-1 pb-3 text-base font-semibold transition-colors sm:text-lg ${
                activeTab === "google"
                  ? "border-[#c2185b] text-gray-950"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              }`}
            >
              Google Reviews
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "video"}
              aria-controls="reviews-panel"
              onClick={() => changeTab("video")}
              className={`border-b-4 px-1 pb-3 text-base font-semibold transition-colors sm:text-lg ${
                activeTab === "video"
                  ? "border-[#c2185b] text-gray-950"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              }`}
            >
              Video Reviews
            </button>
          </div>
        </div>

        <div
          id="reviews-panel"
          role="tabpanel"
          className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {visibleReviews.map((review, index) => (
            <ReviewCard
              key={`${activeTab}-${review.initials}-${index}`}
              review={review}
            />
          ))}
        </div>

        <div className="mt-8 flex items-center gap-5">
          <button
            type="button"
            onClick={previous}
            disabled={safeStartIndex === 0}
            aria-label="Previous reviews"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-white shadow-md transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={next}
            disabled={safeStartIndex >= maxStart}
            aria-label="Next reviews"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-white shadow-md transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-300"
            role="progressbar"
            aria-label="Review carousel position"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <div
              className="h-full rounded-full bg-[#c2185b] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
