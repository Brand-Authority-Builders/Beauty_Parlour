"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Review, ReviewsData } from "@/lib/reviews";

type Props = {
  data: ReviewsData;
};

function ReviewCard({ review }: { review: Review }) {
  const rating = Math.max(0, Math.min(5, review.rating));

  return (
    <article className="flex h-full min-h-[280px] flex-col rounded-xl border border-gray-100 bg-white p-4 shadow-[0_3px_12px_rgba(0,0,0,0.07)] sm:min-h-[320px] sm:rounded-2xl sm:p-6 lg:min-h-[390px] lg:p-8">

      {/* Reviewer Information */}
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d81b60] to-[#a50050] text-sm font-bold text-white sm:h-14 sm:w-14 sm:text-lg lg:h-16 lg:w-16 lg:text-xl">
          {review.initials}
        </div>

        <div className="min-w-0">
          <h3 className="break-words text-[22px] font-bold leading-tight text-black sm:text-2xl">
            {review.name}
          </h3>

          <p className="mt-1 text-base text-black">
            Google Reviewer
          </p>
        </div>
      </div>

      {/* Star Rating */}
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

      {/* Review Description */}
      <p className="mt-3 flex-1 whitespace-pre-line break-words text-base leading-relaxed text-black sm:mt-4 sm:leading-[1.75]">
        {review.text}
      </p>

    </article>
  );
}

export default function ReviewsContent({ data }: Props) {
  const [activeTab, setActiveTab] = useState<"google" | "video">("google");
  const [reviewsPerPage, setReviewsPerPage] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);
  const hasDragged = useRef(false);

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
    setIsDragging(false);
    hasDragged.current = false;

    requestAnimationFrame(() => {
      sliderRef.current?.scrollTo({
        left: 0,
        behavior: "instant",
      });
    });
  }

  function getCardDistance() {
    const container = sliderRef.current;
    if (!container) return 0;

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return 0;

    const gap =
      parseFloat(window.getComputedStyle(container).columnGap) || 0;

    return firstCard.offsetWidth + gap;
  }

  function scrollReviews(direction: "left" | "right") {
    const container = sliderRef.current;
    if (!container) return;

    const distance = getCardDistance();
    if (!distance) return;

    const targetIndex =
      direction === "left"
        ? Math.max(0, safeStartIndex - 1)
        : Math.min(maxStart, safeStartIndex + 1);

    container.scrollTo({
      left: targetIndex * distance,
      behavior: "smooth",
    });
  }

  function previous() {
    scrollReviews("left");
  }

  function next() {
    scrollReviews("right");
  }

  // Start dragging with the mouse.
  function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if (e.button !== 0 || !sliderRef.current) return;

    dragStartX.current = e.pageX;
    dragStartScrollLeft.current = sliderRef.current.scrollLeft;
    hasDragged.current = false;
    setIsDragging(true);
  }

  // Move the carousel while dragging.
  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!isDragging || !sliderRef.current) return;

    const distance = e.pageX - dragStartX.current;

    if (Math.abs(distance) > 3) {
      hasDragged.current = true;
    }

    if (hasDragged.current) {
      e.preventDefault();
      sliderRef.current.scrollLeft =
        dragStartScrollLeft.current - distance;
    }
  }

  // Stop dragging when the mouse is released or leaves the carousel.
  function stopDragging() {
    setIsDragging(false);
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-24 bg-white px-4 pt-0 pb-0 text-black sm:px-6 sm:pt-0 sm:pb-0 lg:px-12 lg:pt-0 lg:pb-0"
    >
      <div className="mx-auto max-w-[1370px]">

        {/* Section Heading */}
        <header className="text-center">
<h2
  id="reviews-heading"
  className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
>
  {data.heading}
</h2>

          <p className="mx-auto mt-3 max-w-[1000px] text-base leading-relaxed text-black sm:mt-5">
            {data.description}
          </p>
        </header>

        {/* Review Tabs */}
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
              className={`border-b-4 px-1 pb-3 text-base font-semibold transition-colors ${
                activeTab === "google"
                  ? "border-[#c2185b] text-black"
                  : "border-transparent text-black hover:text-black"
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
              className={`border-b-4 px-1 pb-3 text-base font-semibold transition-colors ${
                activeTab === "video"
                  ? "border-[#c2185b] text-black"
                  : "border-transparent text-black hover:text-black"
              }`}
            >
              Video Reviews
            </button>
          </div>
        </div>

        {/* Slider Arrows */}
        {reviews.length > reviewsPerPage && (
          <div className="mt-5 flex items-center justify-end gap-3 sm:mt-7">
            <button
              type="button"
              onClick={previous}
              disabled={safeStartIndex === 0}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#c2185b] text-base shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={next}
              disabled={safeStartIndex >= maxStart}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#c2185b] text-base shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Reviews Carousel */}
        <div
          id="reviews-panel"
          role="tabpanel"
          aria-label={
            activeTab === "google" ? "Google reviews" : "Video reviews"
          }
          className="mt-4 overflow-hidden sm:mt-5"
        >
          <div
            ref={sliderRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            onDragStart={(e) => e.preventDefault()}
            onScroll={(event) => {
              const container = event.currentTarget;
              const distance = getCardDistance();

              if (distance > 0) {
                const currentIndex = Math.max(
                  0,
                  Math.min(
                    maxStart,
                    Math.round(container.scrollLeft / distance)
                  )
                );

                setActiveIndex(currentIndex);
              }
            }}
            className={`flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 select-none sm:gap-6 lg:gap-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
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

        {/* Progress Indicator */}
        {reviews.length > reviewsPerPage && (
          <div className="mt-3 flex items-center">
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-gray-300"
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