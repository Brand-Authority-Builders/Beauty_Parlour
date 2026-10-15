"use client";

import { useState } from "react";

export default function HairHero() {
  const [readMore, setReadMore] = useState(false);

  return (
    <section className="relative isolate min-h-[680px] overflow-hidden md:min-h-[760px]">
      {/* Hair salon background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=2200&q=90')",
        }}
      />

      {/* Dark overlay for readable text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/90 to-black/10"
      />

      <div className="mx-auto flex min-h-[680px] max-w-[1600px] items-center px-6 py-14 sm:px-10 md:min-h-[760px] md:px-16 lg:px-[5.3%]">
        <div className="w-full max-w-[650px]">
          {/* Google reviews rating */}
          <div className="mb-10 flex items-center gap-3">
            <div className="flex -space-x-3" aria-hidden="true">
              {[
                { initial: "P", color: "bg-[#9b7669]" },
                { initial: "A", color: "bg-[#b88c91]" },
                { initial: "R", color: "bg-[#69594d]" },
              ].map((person) => (
                <div
                  key={person.initial}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-white ${person.color} text-sm font-semibold text-white sm:h-[52px] sm:w-[52px]`}
                >
                  {person.initial}
                </div>
              ))}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">4.9</span>
                <span className="text-lg tracking-[2px] text-white sm:text-xl">
                  ★★★★★
                </span>
              </div>

              <p className="text-sm text-white/90 sm:text-base">
                551 Google Reviews
              </p>
            </div>
          </div>

          {/* Hero heading */}
          <h1 className="max-w-[600px] text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl md:text-7xl lg:text-[88px]">
            Hair Salon
            <br />
            in Raipur
          </h1>

          {/* Hero description */}
          <div className="mt-7 space-y-5 text-base leading-8 text-white/90 sm:text-lg sm:leading-9">
            <p>
              Finding the best hair salon in Raipur starts with comparing
              services, client reviews, and expert experience. Whether you
              need a stylish haircut, hair color, smoothening, or hair spa,
              the right salon ensures you look and feel your best.
            </p>

            <p>
              We help you discover top-rated hair salons in Raipur that
              offer professional hair care, skilled stylists, premium
              products, and a luxurious salon experience.
            </p>

            {readMore && (
              <p>
                From refreshing haircuts to nourishing hair treatments,
                explore hair care options that suit your style and
                preferences. Our goal is to help you find the right salon
                experience for your next look.
              </p>
            )}
          </div>

          {/* Read more / Read less toggle */}
          <button
            type="button"
            onClick={() => setReadMore((previous) => !previous)}
            aria-expanded={readMore}
            className="mt-8 inline-flex items-center gap-3 text-lg font-medium text-[#ff8da1] transition-colors hover:text-[#ffb4c1] sm:text-xl"
          >
            {readMore ? "Read less" : "Read more"}

            <svg
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-200 ${
                readMore ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}