
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Review, ReviewsData } from "@/lib/reviews";

type Props = {
  data: ReviewsData;
};

function ReviewCard({ review }: { review: Review }) {
  const rating = Math.max(0, Math.min(5, review.rating));

  return (
    <article className="flex h-full min-h-[280px] flex-col rounded-xl border border-gray-100 bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,0.07)] sm:min-h-[320px] sm:rounded-2xl sm:p-6 lg:min-h-[390px] lg:p-8">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d81b60] to-[#a50050] text-sm font-bold text-white sm:h-14 sm:w-14 sm:text-lg lg:h-16 lg:w-16 lg:text-xl">
          {review.initials}
        </div>

        <div className="min-w-0">
          <h3 className="break-words text-base font-bold text-gray-950 sm:text-lg">
            {review.name}
          </h3>
          <p className="mt-1 text-xs text-gray-600 sm:text-sm">
            Google Reviewer
          </p>
        </div>
      </div>

      <div
        className="mt-4 flex gap-0.5 text-[#c2185b] sm:mt-6 sm:gap-1"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-4 w-4 sm:h-5 sm:w-5 ${
              index < rating ? "fill-current" : "fill-none"
            }`}
            strokeWidth={1}
            aria-hidden="true"
          />
        ))}
      </div>

      <p className="mt-3 flex-1 whitespace-pre-line break-words text-sm leading-relaxed text-gray-900 sm:mt-4 sm:text-[15px] sm:leading-[1.75] lg:text-base">
        {review.text}
      </p>
    </article>
  );
}

export default function ReviewsContent({ data }: Props) {
  const [activeTab, setActiveTab] = useState<"google" | "video">("google");
  const [reviewsPerPage, setReviewsPerPage] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function updateReviewsPerPage() {
      if (window.innerWidth >= 1024) {
        setReviewsPerPage(3);
      } else if (window.innerWidth >= 640) {
        setReviewsPerPage(2);
      } else {
        setReviewsPerPage(1);
      }
    }

    updateReviewsPerPage();
    window.addEventListener("resize", updateReviewsPerPage);

    return () => {
      window.removeEventListener("resize", updateReviewsPerPage);
    };
  }, []);

  const reviews =
    activeTab === "google" ? data.googleReviews : data.videoReviews;

  const maxStart = Math.max(0, reviews.length - reviewsPerPage);
  const safeStartIndex = Math.min(activeIndex, maxStart);
  const progress =
    maxStart === 0 ? 100 : (safeStartIndex / maxStart) * 100;

  function changeTab(tab: "google" | "video") {
    setActiveTab(tab);
    setActiveIndex(0);
  }

  function previous() {
    setActiveIndex((current) => Math.max(0, current - 1));
  }

  function next() {
    setActiveIndex((current) => Math.min(maxStart, current + 1));
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-24 bg-white px-4 py-10 text-gray-950 sm:px-6 sm:py-16 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-[1370px]">
        <header className="text-center">
          <h2
            id="reviews-heading"
            className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-3xl font-bold leading-tight tracking-tight text-transparent sm:text-4xl lg:text-5xl xl:text-[64px]"
          >
            {data.heading}
          </h2>

          <p className="mx-auto mt-3 max-w-[1000px] text-sm leading-relaxed text-gray-600 sm:mt-5 sm:text-base lg:text-[21px]">
            {data.description}
          </p>
        </header>

        <div className="mt-8 border-b border-gray-300 sm:mt-12">
          <div
            className="flex justify-center gap-6 sm:gap-12"
            role="tablist"
            aria-label="Review types"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "google"}
              aria-controls="reviews-panel"
              onClick={() => changeTab("google")}
              className={`border-b-4 px-1 pb-3 text-sm font-semibold transition-colors sm:text-base lg:text-lg ${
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
              className={`border-b-4 px-1 pb-3 text-sm font-semibold transition-colors sm:text-base lg:text-lg ${
                activeTab === "video"
                  ? "border-[#c2185b] text-gray-950"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              }`}
            >
              Video Reviews
            </button>
          </div>
        </div>

        {/* Horizontally scrollable reviews */}
        <div
          id="reviews-panel"
          role="tabpanel"
          aria-label={
            activeTab === "google" ? "Google reviews" : "Video reviews"
          }
          className="mt-5 overflow-hidden sm:mt-8"
        >
          <div
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 sm:gap-6 lg:gap-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            onScroll={(event) => {
              const container = event.currentTarget;
              const firstCard = container.firstElementChild as HTMLElement | null;

              if (!firstCard) return;

              const styles = window.getComputedStyle(container);
              const gap = parseFloat(styles.columnGap) || 0;
              const cardWidth = firstCard.offsetWidth + gap;

              if (cardWidth > 0) {
                setActiveIndex(
                  Math.max(0, Math.min(maxStart, Math.round(container.scrollLeft / cardWidth)))
                );
              }
            }}
          >
            {reviews.map((review, index) => (
              <div
                key={`${activeTab}-${review.initials}-${index}`}
                className="w-full min-w-0 shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation buttons and progress indicator: mobile only */}
        {reviews.length > 1 && (
          <div className="mt-4 flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                const container = document.querySelector(
                  "#reviews-panel > div"
                ) as HTMLDivElement | null;

                if (container) {
                  const firstCard = container.firstElementChild as HTMLElement | null;
                  const gap = parseFloat(
                    window.getComputedStyle(container).columnGap
                  ) || 0;

                  if (firstCard) {
                    container.scrollBy({
                      left: -(firstCard.offsetWidth + gap),
                      behavior: "smooth",
                    });
                  }
                }

                previous();
              }}
              disabled={safeStartIndex === 0}
              aria-label="Previous reviews"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-white shadow-md transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                const container = document.querySelector(
                  "#reviews-panel > div"
                ) as HTMLDivElement | null;

                if (container) {
                  const firstCard = container.firstElementChild as HTMLElement | null;
                  const gap = parseFloat(
                    window.getComputedStyle(container).columnGap
                  ) || 0;

                  if (firstCard) {
                    container.scrollBy({
                      left: firstCard.offsetWidth + gap,
                      behavior: "smooth",
                    });
                  }
                }

                next();
              }}
              disabled={safeStartIndex >= maxStart}
              aria-label="Next reviews"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-100 bg-white shadow-md transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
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
        )}
      </div>
    </section>
  );
}
