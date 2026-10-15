"use client";

import { useState } from "react";

const googleReviews = [
  {
    initials: "PS",
    name: "Priya S.",
    text: "I had a facial at Rita's Beauty World in Raipur and the experience was wonderful! My skin felt so clean, fresh, and rejuvenated. The staff is very professional and uses high-quality products. Highly recommend their facial services to everyone!",
  },
  {
    initials: "AN",
    name: "Ankita N.",
    text: "I went for a hydrating facial and the results were amazing. My skin feels smoother, brighter, and more glowing. The team explained everything well and made me feel very comfortable throughout the session. Will definitely visit again!",
  },
  {
    initials: "RK",
    name: "Ritika K.",
    text: "Excellent facial service in Raipur! My skin looks clearer and healthier after just one session. The ambiance is relaxing and the staff is friendly and skilled. Rita's Beauty World is now my go-to place for skincare!",
  },
  {
    initials: "SG",
    name: "Sneha G.",
    text: "A lovely salon experience. The facial treatment was relaxing, and the staff took time to explain the process. The salon felt clean and welcoming. I would happily recommend it to friends.",
  },
  {
    initials: "MP",
    name: "Meera P.",
    text: "I enjoyed my facial session here. The team was attentive, the atmosphere was peaceful, and my skin felt refreshed afterward. Looking forward to my next visit!",
  },
  {
    initials: "DS",
    name: "Divya S.",
    text: "Very friendly staff and a beautiful salon. I had a comfortable experience from beginning to end. The team helped me understand the available facial options.",
  },
];

const videoReviews = [
  {
    initials: "AS",
    name: "Aarohi S.",
    text: "My facial experience was relaxing and enjoyable. The staff was welcoming and explained each step clearly. I loved the calm atmosphere!",
  },
  {
    initials: "NK",
    name: "Neha K.",
    text: "I had a wonderful skincare appointment. The team was professional and attentive, and the salon was clean and comfortable.",
  },
  {
    initials: "PM",
    name: "Pooja M.",
    text: "A lovely place for self-care in Raipur. I felt comfortable throughout the treatment and appreciated the friendly service.",
  },
  {
    initials: "RK",
    name: "Riya K.",
    text: "The entire appointment felt peaceful. The staff listened to my concerns and helped me choose a facial treatment.",
  },
  {
    initials: "TI",
    name: "Tanvi I.",
    text: "A welcoming salon with a relaxing environment. I had a pleasant experience and would love to return.",
  },
  {
    initials: "KS",
    name: "Kavya S.",
    text: "The team was kind and attentive. My appointment was smooth, comfortable, and a lovely break from my busy day.",
  },
];

export default function MakeupReviewSection() {
  const [activeTab, setActiveTab] = useState<"google" | "video">("google");
  const [startIndex, setStartIndex] = useState(0);

  const reviews = activeTab === "google" ? googleReviews : videoReviews;

  const visibleReviews = Array.from({ length: 3 }, (_, index) => {
    return reviews[(startIndex + index) % reviews.length];
  });

  const changeTab = (tab: "google" | "video") => {
    setActiveTab(tab);
    setStartIndex(0);
  };

  const previousReviews = () => {
    setStartIndex((current) => (current - 1 + reviews.length) % reviews.length);
  };

  const nextReviews = () => {
    setStartIndex((current) => (current + 1) % reviews.length);
  };

  const progress = ((startIndex + 1) / reviews.length) * 100;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fff8f8] via-white to-[#fff5f6] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1380px]">
        {/* Heading */}
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-serif text-4xl font-bold leading-tight text-[#68132f] sm:text-5xl lg:text-[76px]">
            <span className="bg-gradient-to-r from-[#d31f4e] to-[#35103f] bg-clip-text text-transparent">
              Reviews of Makeup Artist
            </span>
            <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#d31f4e] to-[#35103f] bg-clip-text text-transparent">
              {" "}at Rita&apos;s Beauty World
            </span>
          </h2>

          <div className="my-5 flex items-center justify-center gap-3 text-[#ed4d8b]">
            <span className="h-[2px] w-12 bg-[#f4a5bd]" />
            <span className="text-3xl leading-none">❀</span>
            <span className="h-[2px] w-12 bg-[#f4a5bd]" />
          </div>

          <p className="text-base leading-7 text-[#4b5565] sm:text-lg sm:leading-8">
            Discover why Rita&apos;s Beauty World is one of the most loved
            beauty parlours and salons in Raipur.
            <br className="hidden sm:block" />
            Real experiences, happy clients, and beautiful transformations.
          </p>
        </div>

        {/* Review tabs */}
        <div className="mt-8 flex justify-center border-b border-[#dedede] sm:mt-10">
          <button
            type="button"
            onClick={() => changeTab("google")}
            className={`border-b-[3px] px-5 py-4 text-sm font-semibold transition-colors sm:px-7 sm:text-lg ${
              activeTab === "google"
                ? "border-[#d41455] text-[#171717]"
                : "border-transparent text-[#858585] hover:text-[#d41455]"
            }`}
            aria-pressed={activeTab === "google"}
          >
            Google Reviews
          </button>

          <button
            type="button"
            onClick={() => changeTab("video")}
            className={`border-b-[3px] px-5 py-4 text-sm font-semibold transition-colors sm:px-7 sm:text-lg ${
              activeTab === "video"
                ? "border-[#d41455] text-[#171717]"
                : "border-transparent text-[#858585] hover:text-[#d41455]"
            }`}
            aria-pressed={activeTab === "video"}
          >
            Video Reviews
          </button>
        </div>

        {/* Review cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {visibleReviews.map((review, index) => (
            <article
              key={`${activeTab}-${startIndex}-${index}`}
              className="flex min-h-[330px] flex-col rounded-2xl border border-[#f0eeee] bg-white/90 p-6 shadow-[0_3px_12px_rgba(74,24,43,0.08)] transition-transform duration-200 hover:-translate-y-1 sm:p-7"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e92c67] to-[#b90f4a] text-xl font-semibold text-white shadow-sm">
                  {review.initials}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#171717]">
                    {review.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#667085]">
                    {activeTab === "google" ? "Google Reviewer" : "Video Reviewer"}
                  </p>
                </div>
              </div>

              <div
                className="mt-6 text-2xl tracking-[3px] text-[#d82058]"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>

              <p className="mt-3 text-[15px] leading-7 text-[#20202a] sm:text-base">
                {review.text}
              </p>
            </article>
          ))}
        </div>

        {/* Carousel controls and progress */}
        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:gap-6">
          <div className="flex shrink-0 items-center gap-4">
            <button
              type="button"
              onClick={previousReviews}
              aria-label="Previous reviews"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-3xl text-[#191919] shadow-[0_2px_10px_rgba(0,0,0,0.10)] transition hover:bg-[#fff0f4] hover:text-[#d41455]"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={nextReviews}
              aria-label="Next reviews"
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-3xl text-[#191919] shadow-[0_2px_10px_rgba(0,0,0,0.10)] transition hover:bg-[#fff0f4] hover:text-[#d41455]"
            >
              ›
            </button>
          </div>

          <div
            className="h-[5px] w-full overflow-hidden rounded-full bg-[#dedede]"
            role="progressbar"
            aria-label="Review carousel progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#d41455] to-[#e32a68] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}