
"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Star } from "lucide-react";

const reviews = [
  { initials: "A", color: "bg-rose-200", text: "A" },
  { initials: "P", color: "bg-amber-200", text: "P" },
  { initials: "S", color: "bg-orange-200", text: "S" },
];

export default function HomeHero() {
  const [expanded, setExpanded] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#15120f] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2400&q=90')",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/10"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/15"
      />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1720px] items-center px-6 py-12 sm:px-10 lg:px-[7.5%]">
        <div className="w-full max-w-[840px]">
          <div className="mb-8 flex items-center gap-4 sm:mb-10">
            <div className="flex -space-x-3">
              {reviews.map((review) => (
                <div
                  key={review.initials}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${review.color} text-lg font-semibold text-stone-800 shadow-lg`}
                  aria-label={`Reviewer ${review.initials}`}
                >
                  {review.text}
                </div>
              ))}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold leading-none">
                  4.9
                </span>

                <div
                  className="flex gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="h-[17px] w-[17px] fill-white text-white"
                      strokeWidth={1}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-1 text-sm text-white/90">
                551 Google Reviews
              </p>
            </div>
          </div>

          <h1 className="max-w-[850px] text-[clamp(2.8rem,6.2vw,5.9rem)] font-bold leading-[1.04] tracking-[-0.045em]">
            Beauty Parlour
            <br />
            and Salon in Raipur
          </h1>

          <div className="mt-8 max-w-[680px] space-y-4 text-base leading-[1.75] text-white/90 sm:mt-10 sm:text-lg">
            <p>
              Finding the best{" "}
              <strong className="font-semibold text-white">
                beauty parlour and salon in Raipur
              </strong>{" "}
              starts with comparing services, client reviews, and expert
              experience. Whether you need bridal makeup, skincare, hair
              treatments, or a complete makeover, the right salon ensures
              you look and feel your best.
            </p>

            <p>
              We help you discover top-rated beauty parlours and salons in
              Raipur that offer professional services, hygiene, quality
              products, and a luxurious experience.
            </p>

            {expanded && (
              <p>
                Explore your options, compare available services, and find
                a salon that suits your style, preferences, and beauty
                needs. From everyday grooming to special occasions,
                discover the right experience for you.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-5 inline-flex items-center gap-2 text-base font-medium text-white transition-colors hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-lg"
          >
            {expanded ? "Read less" : "Read more"}

            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </section>
    </main>
  );
}
