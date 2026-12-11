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
    <article className="rounded-xl border border-gray-100 bg-white p-3 shadow-[0_3px_12px_rgba(0,0,0,0.07)] sm:rounded-2xl sm:p-4">

      {/* Reviewer Information */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d81b60] to-[#a50050] text-sm font-bold text-white sm:h-11 sm:w-11 sm:text-base">
          {review.initials}
        </div>

        <div className="min-w-0">
          <h3 className="break-words text-lg font-bold leading-tight text-black sm:text-xl">
            {review.name}
          </h3>

          <p className="mt-0.5 text-sm text-black">
            Google Reviewer
          </p>
        </div>
      </div>

      {/* Star Rating */}
      <div
        className="mt-3 flex gap-0.5 text-[#c2185b]"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-4 w-4 ${
              index < rating ? "fill-current" : "fill-none"
            }`}
            strokeWidth={1}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Review Description */}
      <p className="mt-2.5 whitespace-pre-line break-words text-sm leading-6 text-black sm:text-base sm:leading-relaxed">
        {review.text}
      </p>

    </article>
  );
}

export default function ReviewsContent({ data }: Props) {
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

  const reviews = data.googleReviews;

  const maxStart = Math.max(0, reviews.length - reviewsPerPage);
  const safeStartIndex = Math.min(activeIndex, maxStart);
  const progress =
    maxStart === 0 ? 100 : (safeStartIndex / maxStart) * 100;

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
        <header className="pt-4 text-center sm:pt-6">
<h2
  id="reviews-heading"
  className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
>
  {data.heading}
</h2>

          <p className="mx-auto mt-3 max-w-[780px] text-base leading-relaxed text-black sm:mt-5">
            {data.description}
          </p>
        </header>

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
          aria-label="Google reviews"
          className="mt-5 overflow-hidden"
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
                key={`${review.initials}-${index}`}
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
