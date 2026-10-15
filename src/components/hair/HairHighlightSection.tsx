"use client";

import { useState } from "react";

const reasons = [
  {
    title: "Expert & Experienced Team",
    icon: "♙",
    description:
      "Our highly skilled hairstylists bring years of experience and stay updated with the latest techniques to give you safe, stylish and long-lasting results.",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "Expert & Experienced Team",
  },
  {
    title: "Premium Quality Products",
    icon: "♧",
    description:
      "We focus on quality hair care products selected to support your hair's needs. Our stylists help you choose suitable products and treatments for your hair type.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "Premium Quality Products",
  },
  {
    title: "Wide Range of Hair Services",
    icon: "✧",
    description:
      "From haircuts and styling to coloring, smoothing and nourishing hair spa treatments, explore services designed around your style and preferences.",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "Wide Range of Hair Services",
  },
  {
    title: "Personalized Care",
    icon: "♙",
    description:
      "Every client has different hair goals. We take time to understand your preferences and help you choose a hairstyle and care routine that suits you.",
    image:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "Personalized Care",
  },
  {
    title: "Hygienic & Safe Environment",
    icon: "♡",
    description:
      "A comfortable salon experience starts with cleanliness. We aim to maintain a welcoming environment and follow appropriate hygiene practices during services.",
    image:
      "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "Hygienic & Safe Environment",
  },
  {
    title: "Latest Techniques & Trends",
    icon: "◷",
    description:
      "Discover modern haircuts, styling ideas and color trends. Our team can help you find a look that reflects your personality and works with your lifestyle.",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "Latest Techniques & Trends",
  },
  {
    title: "Affordable Luxury",
    icon: "♡",
    description:
      "Enjoy a relaxing beauty experience with services selected to suit your needs. Contact the salon for current service options and pricing.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "Affordable Luxury",
  },
  {
    title: "100% Customer Satisfaction",
    icon: "♧",
    description:
      "Your comfort and experience matter to us. We listen to your expectations and work with you to create a result you feel confident wearing.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85",
    shortLabel: "100% Customer Satisfaction",
  },
];

export default function HairWhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReason = reasons[activeIndex];

  return (
    <section className="relative overflow-hidden bg-[#fff7f7] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      {/* Heading */}
      <div className="relative mx-auto mb-9 max-w-6xl text-center">
        <div
          aria-hidden="true"
          className="mb-3 flex items-center justify-center gap-3 text-2xl text-[#e52c5c]"
        >
          <span className="h-px w-12 bg-[#e52c5c]" />
          ❧ ❀ ❧
          <span className="h-px w-12 bg-[#e52c5c]" />
        </div>

        <h2 className="font-serif text-3xl font-bold leading-tight text-[#571c24] sm:text-4xl md:text-5xl lg:text-6xl">
          Why customers get hair services
          <br className="hidden lg:block" /> from Rita’s Beauty World in Raipur?
        </h2>

        <div className="mt-4 text-xl text-[#e52c5c]" aria-hidden="true">
          ── ✿ ──
        </div>

        <p className="mx-auto mt-4 max-w-5xl text-base leading-7 text-[#292633] sm:text-lg sm:leading-8">
          At Rita’s Beauty World, we focus on delivering confidence, care and
          outstanding results. Our clients choose us because we combine expert
          hands, premium products and a relaxing experience — giving you
          salon-quality hair care and stunning results right here in Raipur.
        </p>
      </div>

      {/* Main two-column layout */}
      <div className="mx-auto grid max-w-[1450px] grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        {/* Left: Dynamic image and benefit highlights */}
        <div className="relative flex min-h-[600px] flex-col overflow-hidden rounded-[24px] border border-[#f4deda] bg-[#f9e9e5] shadow-[0_5px_18px_rgba(85,36,47,0.08)] sm:min-h-[650px]">
          <img
            key={activeReason.image}
            src={activeReason.image}
            alt={activeReason.title}
            className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
            loading="lazy"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#fff4ef]/10 via-transparent to-[#f5b3b9]/20" />

          {/* Salon branding */}
          <div className="relative z-10 p-6 sm:p-8">
            <p className="font-serif text-5xl italic leading-tight text-[#bd234a] drop-shadow-sm sm:text-6xl">
              Rita’s
            </p>
            <p className="mt-1 font-serif text-2xl text-[#bd234a] sm:text-3xl">
              Beauty World
            </p>
            <div className="mt-3 flex items-center gap-2 text-[#bd234a]">
              <span className="h-px w-10 bg-current" />
              <span aria-hidden="true">❀</span>
              <span className="h-px w-10 bg-current" />
            </div>
            <p className="mt-5 font-serif text-2xl leading-tight text-[#571c24] sm:text-3xl">
              Great Hair.
              <br />
              Greater You.
            </p>
          </div>

          {/* Bottom benefit strip */}
          <div className="relative z-10 mt-auto p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-y-4 rounded-[20px] border border-[#f7b3bf] bg-[#f7b0bb]/95 p-4 sm:grid-cols-4 sm:p-5">
              {[
                { icon: "♙", label: "Expert & Experienced Team" },
                { icon: "♧", label: "Premium Quality Products" },
                { icon: "♡", label: "Hygienic & Safe Environment" },
                { icon: "♡", label: "Customer Satisfaction" },
              ].map((benefit, index) => (
                <button
                  key={benefit.label}
                  type="button"
                  onClick={() => setActiveIndex([0, 1, 4, 7][index])}
                  className={`flex flex-col items-center justify-start px-2 text-center transition ${
                    index % 2 === 0 ? "sm:border-r sm:border-[#e96783]" : ""
                  } ${index < 2 ? "sm:border-b-0" : ""}`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-3xl text-[#d92557] sm:h-[68px] sm:w-[68px]">
                    {benefit.icon}
                  </span>
                  <span className="mt-3 max-w-[130px] text-sm leading-5 text-[#571c24] sm:text-base sm:leading-6">
                    {benefit.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Interactive accordion */}
        <div className="flex flex-col gap-3">
          {reasons.map((reason, index) => {
            const isActive = activeIndex === index;

            return (
              <article
                key={reason.title}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isActive
                    ? "border-[#f18aa3] bg-white shadow-sm"
                    : "border-[#f4d9df] bg-white/65 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isActive ? -1 : index)}
                  aria-expanded={isActive}
                  className={`flex min-h-[66px] w-full items-center gap-4 px-4 py-3 text-left sm:px-5 ${
                    isActive ? "bg-[#fff0f3]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fff4f6] text-3xl text-[#e52c5c]"
                  >
                    {reason.icon}
                  </span>

                  <span className="flex-1 text-base font-semibold text-[#32151b] sm:text-lg">
                    {reason.title}
                  </span>

                  <svg
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#e52c5c] transition-transform duration-200 ${
                      isActive ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="m6 9 6 6 6-6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {isActive && (
                  <div className="grid grid-cols-1 items-center gap-4 px-5 pb-4 sm:grid-cols-[minmax(0,1fr)_150px] sm:px-7">
                    <p className="text-sm leading-7 text-[#292633] sm:text-base">
                      {reason.description}
                    </p>

                    <img
                      src={reason.image}
                      alt={reason.title}
                      className="h-28 w-full rounded-xl object-cover sm:h-[118px]"
                      loading="lazy"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}