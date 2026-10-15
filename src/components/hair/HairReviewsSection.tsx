"use client";

import { useState } from "react";

const reviews = [
  {
    initials: "PS",
    name: "Priya S.",
    text: "Rita's Beauty World is my go-to salon in Raipur! The staff is highly professional, friendly, and skilled. I had a great experience with their hair spa and facial. The results were amazing! The salon is clean, well-maintained, and uses top-quality products. Highly recommend it to everyone!",
  },
  {
    initials: "AN",
    name: "Ankita N.",
    text: "I visited Rita's Beauty World for a bridal makeup trial and I was blown away! They understood exactly what I wanted and made me look and feel so beautiful. The makeup lasted all day, and I received so many compliments. Thank you for making my special day even more memorable!",
  },
  {
    initials: "RK",
    name: "Ritika K.",
    text: "The best beauty parlour in Raipur! From haircuts to nail art, everything is perfect here. The ambience is relaxing and the team is very welcoming. I always leave the salon feeling refreshed and satisfied. Keep up the great work, Rita's Beauty World!",
  },
  {
    initials: "SM",
    name: "Sneha M.",
    text: "I loved the salon experience. The staff was friendly, the atmosphere was relaxing, and the service was professional. I would love to visit again for my next hair treatment.",
  },
  {
    initials: "NK",
    name: "Neha K.",
    text: "A lovely salon experience with attentive staff and a welcoming atmosphere. The team took time to understand what I wanted and made the visit comfortable.",
  },
  {
    initials: "PG",
    name: "Pooja G.",
    text: "Great ambience and a professional team. The salon offers a relaxing experience, and I appreciated the attention to detail throughout my visit.",
  },
];

const decorativeFlowers = [
  { className: "left-[-38px] top-12 rotate-[-25deg]", symbol: "❧" },
  { className: "right-[-30px] top-8 rotate-[25deg]", symbol: "❀" },
];

export default function HairReviewsSection() {
  const [activeTab, setActiveTab] = useState<"google" | "video">("google");
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleReviews = Array.from({ length: 3 }, (_, offset) => {
    return reviews[(activeIndex + offset) % reviews.length];
  });

  function changeSlide(direction: number) {
    setActiveIndex(
      (current) => (current + direction + reviews.length) % reviews.length
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#fff7f7] px-5 py-16 text-[#292633] sm:px-8 sm:py-20 lg:px-12">
      {/* Decorative floral accents */}
      {decorativeFlowers.map((flower) => (
        <span
          key={flower.className}
          aria-hidden="true"
          className={`pointer-events-none absolute ${flower.className} select-none font-serif text-[150px] leading-none text-[#f5b6c5]/70 sm:text-[210px]`}
        >
          {flower.symbol}
        </span>
      ))}

      <div className="relative mx-auto max-w-[1375px]">
        {/* Section heading */}
        <div className="mx-auto max-w-5xl text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-3 flex max-w-[200px] items-center justify-center gap-2 text-[#ee7e9b]"
          >
            <span className="h-px flex-1 bg-[#ee7e9b]" />
            <span className="text-2xl">❀</span>
            <span className="h-px flex-1 bg-[#ee7e9b]" />
          </div>

          <h2 className="font-serif text-3xl font-bold leading-tight text-[#571c24] sm:text-4xl md:text-5xl lg:text-[56px]">
            Reviews of Rita's Beauty World
            <br className="hidden sm:block" /> Hair Salon in Raipur
          </h2>

          <div
            aria-hidden="true"
            className="mt-2 text-[#ee7e9b]"
          >
            ❧
          </div>

          <p className="mt-3 text-base leading-7 text-[#555260] sm:text-lg">
            Discover why Rita's Beauty World Hair Salon is one of the most
            loved salons in Raipur.
            <br className="hidden md:block" />
            Real experiences, happy clients, and beautiful transformations.
          </p>
        </div>

        {/* Review tabs */}
        <div className="mt-8 flex justify-center border-b border-[#eed4da]">
          <button
            type="button"
            onClick={() => setActiveTab("google")}
            aria-pressed={activeTab === "google"}
            className={`flex items-center gap-2 border-b-[3px] px-4 py-4 text-sm font-semibold transition-colors sm:px-8 sm:text-lg ${
              activeTab === "google"
                ? "border-[#d82c5a] text-[#d82c5a]"
                : "border-transparent text-[#555260] hover:text-[#d82c5a]"
            }`}
          >
            <span className="text-2xl font-bold" aria-hidden="true">
              <span className="text-[#4285F4]">G</span>
            </span>
            Google Reviews
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("video")}
            aria-pressed={activeTab === "video"}
            className={`flex items-center gap-2 border-b-[3px] px-4 py-4 text-sm font-semibold transition-colors sm:px-8 sm:text-lg ${
              activeTab === "video"
                ? "border-[#d82c5a] text-[#d82c5a]"
                : "border-transparent text-[#555260] hover:text-[#d82c5a]"
            }`}
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-current text-xs"
              aria-hidden="true"
            >
              ▶
            </span>
            Video Reviews
          </button>
        </div>

        {/* Google review cards */}
        {activeTab === "google" && (
          <>
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleReviews.map((review) => (
                <article
                  key={review.initials}
                  className="flex min-h-[390px] flex-col rounded-2xl border border-[#f0e4e6] bg-white/80 p-6 shadow-[0_3px_12px_rgba(85,36,47,0.09)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(85,36,47,0.12)] sm:p-8"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#cf2854] text-xl font-semibold text-white sm:h-16 sm:w-16">
                      {review.initials}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-[#201d29]">
                        {review.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#65616e]">
                        Google Reviewer
                      </p>
                    </div>
                  </div>

                  <div
                    aria-label="5 out of 5 stars"
                    className="mt-5 text-[27px] leading-none tracking-[3px] text-[#d82c5a]"
                  >
                    ★★★★★
                  </div>

                  <p className="mt-5 text-[16px] leading-[1.85] text-[#292633]">
                    {review.text}
                  </p>
                </article>
              ))}
            </div>

            {/* Carousel controls */}
            <div className="mt-7 flex items-center justify-between">
              <div className="flex gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={() => changeSlide(-1)}
                  aria-label="Previous reviews"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f4bdcc] text-3xl leading-none text-[#d82c5a] transition hover:bg-[#fce5eb] sm:h-14 sm:w-14"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={() => changeSlide(1)}
                  aria-label="Next reviews"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f4bdcc] text-3xl leading-none text-[#d82c5a] transition hover:bg-[#fce5eb] sm:h-14 sm:w-14"
                >
                  ›
                </button>
              </div>

              <div className="flex items-center gap-3 sm:gap-5">
                {reviews.map((review, index) => (
                  <button
                    key={review.initials}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show review slide ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-3 w-3 rounded-full border-2 transition-all ${
                      activeIndex === index
                        ? "scale-110 border-[#d82c5a] bg-[#d82c5a]"
                        : "border-[#f4bdcc] bg-transparent hover:bg-[#f4bdcc]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {/* Video reviews placeholder */}
        {activeTab === "video" && (
          <div className="mt-7 flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-[#f0e4e6] bg-white/80 px-6 py-12 text-center shadow-sm">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d82c5a] text-2xl text-[#d82c5a]">
              ▶
            </span>
            <h3 className="mt-5 font-serif text-2xl font-bold text-[#571c24]">
              Video Reviews
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-[#65616e]">
              Customer video testimonials can be added here when the videos
              are available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}