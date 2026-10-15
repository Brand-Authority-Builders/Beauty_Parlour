"use client";

import { useState } from "react";

const reviews = [
  {
    name: "Priya Sharma",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
  },
  {
    name: "Ananya Verma",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop&crop=faces",
  },
  {
    name: "Meera Singh",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
  },
];

export default function MakeupHero() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="relative grid min-h-screen grid-cols-1 items-center lg:grid-cols-[49%_51%]">
      {/* Left content */}
      <div className="relative z-10 flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 lg:py-16 xl:px-[58px]">
        {/* Google review badge */}
        <div className="mb-12 flex items-center gap-5 sm:mb-14">
          <div className="flex items-center pl-1">
            {reviews.map((review, index) => (
              <img
                key={review.name}
                src={review.image}
                alt={review.name}
                className={`relative h-[58px] w-[58px] rounded-full border-2 border-white object-cover ${
                  index !== 0 ? "-ml-5" : ""
                }`}
                style={{ zIndex: reviews.length - index }}
              />
            ))}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[27px] font-semibold leading-none">
                4.9
              </span>
              <span
                className="text-[22px] tracking-[1px] text-white"
                aria-label="5 stars"
              >
                ★★★★★
              </span>
            </div>

            <p className="mt-1 text-[16px] leading-tight text-white/90">
              551 Google Reviews
            </p>
          </div>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-[clamp(3.2rem,6.1vw,7rem)] font-medium leading-[0.98] tracking-[-0.045em]">
          <span className="block text-[#f1c778]">
            Makeup Artist
          </span>
          <span className="mt-3 block text-white">
            in Raipur
          </span>
        </h1>

        {/* Decorative gold divider */}
        <div className="my-8 flex max-w-[300px] items-center gap-2">
          <div className="h-px flex-1 bg-gradient-to-r from-[#eac275] to-[#b18a46]" />
          <span className="text-xl leading-none text-[#eac275]">
            ❧
          </span>
          <div className="h-px w-20 bg-gradient-to-r from-[#b18a46] to-transparent" />
        </div>

        {/* Description */}
        <div className="max-w-[660px] space-y-6 text-[16px] leading-[1.8] text-white/90 sm:text-[18px] lg:text-[19px]">
          <p>
            Enhance your natural beauty with the{" "}
            <span className="text-[#f1c778]">
              best makeup artist in Raipur
            </span>{" "}
            at Rita&apos;s Beauty World. From bridal makeup to party
            looks, HD makeup to engagement glam – we create flawless,
            long-lasting looks that make you feel confident and
            beautiful.
          </p>

          <p>
            Our professional makeup artists use premium products and
            the latest techniques to give you a look that&apos;s perfect
            for every occasion.
          </p>

          {expanded && (
            <div className="space-y-4 border-l border-[#c49a54]/50 pl-5 text-white/80">
              <p>
                Whether you are preparing for your wedding,
                engagement, reception, or a special celebration, we
                personalize every look to complement your features,
                outfit, and individual style.
              </p>

              <p>
                Discover your perfect look with Rita&apos;s Beauty
                World and make every special moment unforgettable.
              </p>
            </div>
          )}
        </div>

        {/* Read more / Read less toggle */}
        <button
          type="button"
          onClick={() => setExpanded((previous) => !previous)}
          aria-expanded={expanded}
          className="mt-7 flex w-fit items-center gap-3 text-[18px] text-white transition-colors hover:text-[#f1c778]"
        >
          {expanded ? "Read less" : "Read more"}

          <svg
            aria-hidden="true"
            className={`h-4 w-4 transition-transform duration-300 ${
              expanded ? "rotate-180" : ""
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              d="m6 9 6 6 6-6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Right-side hero image */}
      <div className="relative min-h-[500px] overflow-hidden sm:min-h-[650px] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[53%]">
        <img
          src="https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt="Professional makeup artist working on a client's makeup"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark gradient blending image into the text area */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080807] via-[#080807]/35 to-transparent lg:from-[#080807] lg:via-[#080807]/20 lg:to-transparent" />

        {/* Bottom cinematic shading */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080807]/45 via-transparent to-black/10" />
      </div>
    </section>
  );
}