
"use client";

import { useState } from "react";
import {
  UsersRound,
  ShieldCheck,
  Sparkles,
  Heart,
  Leaf,
  Clock,
  ThumbsUp,
  ChevronDown,
  Gem,
  PackageCheck,
  UserRound,
  Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { WhyChooseUsData } from "@/lib/whyChooseUs";

type Props = {
  data: WhyChooseUsData;
};

const iconMap: Record<string, LucideIcon> = {
  UsersRound,
  ShieldCheck,
  Sparkles,
  Heart,
  Leaf,
  Clock,
  ThumbsUp,
  Gem,
  PackageCheck,
  UserRound,
  Star,
};

function ReasonStarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[22px] w-[22px]"
    >
      <path d="M 11.017 2.814 a 1 1 0 0 1 1.966 0 l 1.051 5.558 a 2 2 0 0 0 1.594 1.594 l 5.558 1.051 a 1 1 0 0 1 0 1.966 l -5.558 1.051 a 2 2 0 0 0 -1.594 1.594 l -1.051 5.558 a 1 1 0 0 1 -1.966 0 l -1.051 -5.558 a 2 2 0 0 0 -1.594 -1.594 l -5.558 -1.051 a 1 1 0 0 1 0 -1.966 l 5.558 -1.051 a 2 2 0 0 0 1.594 -1.594 Z" />
    </svg>
  );
}

export default function WhyChooseUsContent({ data }: Props) {
  const reasons = Array.isArray(data?.reasons) ? data.reasons : [];
  const benefits = Array.isArray(data?.benefits) ? data.benefits : [];

  const [activeIndex, setActiveIndex] = useState<number | null>(
    reasons.length > 0 ? 0 : null
  );

  const activeReason =
    activeIndex !== null ? (reasons[activeIndex] ?? null) : null;

  const currentImage = activeReason?.image ?? data.defaultImage;
  const currentAlt = activeReason?.alt ?? data.defaultAlt;
  const currentTitle = activeReason?.visualTitle ?? data.defaultVisualTitle;
  const currentDescription =
    activeReason?.visualDescription ?? data.defaultVisualDescription;

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="overflow-hidden bg-white px-4 pt-0 pb-10 text-black sm:px-6 sm:pt-0 sm:pb-16 lg:px-12 lg:pt-0 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
<header className="mx-auto max-w-4xl pt-4 text-center sm:pt-6">
  <h2
    id="why-choose-us-heading"
    className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
  >
    {data.heading}
  </h2>

  <p className="mx-auto mt-4 max-w-[780px] text-base leading-7 text-black">
    Customers get beauty services from Ritas Beauty World in Raipur for 5
    main reasons: skilled &amp; experienced beauty professionals, maintains
    hygiene &amp; sanitation, high-quality products, provides a range of
    beauty services, and high customer reviews &amp; ratings.
  </p>

  <p className="mx-auto mt-2 max-w-[780px] text-base leading-7 text-black">
    The 13 other reasons why customers get beauty services or treatments
    from Ritas Beauty World are mentioned below.
  </p>
</header>

        {/* Two-column Content */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2 lg:gap-6">
          {/* LEFT: Dynamic Image and Benefits */}
          <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
            {/* Dynamic Image */}
            <div className="relative h-[300px] overflow-hidden bg-[#fff0eb] sm:h-[350px] lg:h-[330px] xl:h-[360px]">
              {currentImage && (
                <img
                  key={currentImage}
                  src={currentImage}
                  alt={currentAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
                />
              )}

              {/* Soft Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#fff0eb]/95 via-[#fff0eb]/65 to-transparent sm:via-[#fff0eb]/55" />

              {/* Dynamic Branding and Content */}
              <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-7 lg:px-6 xl:px-8">
                <p className="font-serif text-3xl italic leading-none text-[#8c1635] sm:text-4xl">
                  Rita&apos;s
                </p>

                <p className="mt-1.5 text-base font-semibold text-[#d4145a]">
                  Beauty World
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <span className="h-px w-7 bg-[#ed1760]" />
                  <span className="text-base text-[#ed1760]">❧</span>
                  <span className="h-px w-7 bg-[#ed1760]" />
                </div>

                <h2
                  key={currentTitle}
                  className="mt-3 max-w-[280px] font-serif text-[26px] font-semibold leading-snug text-[#52101f] sm:text-[32px]"
                >
                  {currentTitle}
                </h2>

                <p className="mt-2 max-w-[280px] text-base leading-6 text-[#52101f]">
                  {currentDescription}
                </p>
              </div>
            </div>

            {/* Benefits Strip */}
            <div className="grid grid-cols-4 bg-gradient-to-r from-[#e76b89] to-[#e84970] px-1.5 py-4 text-white sm:px-3 sm:py-5">
              {benefits.map((benefit, index) => {
                const Icon = iconMap[benefit.icon] ?? Sparkles;

                return (
                  <div
                    key={`${benefit.label}-${index}`}
                    className={`flex min-w-0 flex-col items-center px-1 text-center ${
                      index !== benefits.length - 1
                        ? "border-r border-white/50"
                        : ""
                    }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#e91e63] sm:h-12 sm:w-12">
                      <Icon
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        strokeWidth={1.6}
                      />
                    </span>

                    <p className="mt-2 whitespace-pre-line text-base font-medium leading-snug">
                      {benefit.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Expandable Reasons */}
          <div className="space-y-2.5">
            {reasons.map((reason, index) => {
              const isOpen = activeIndex === index;
              const panelId = `why-reason-panel-${index}`;

              return (
                <article
                  key={`${reason.title}-${index}`}
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#e9a3b7] bg-white shadow-sm"
                      : "border-[#f9d5df] bg-white/70 hover:border-pink-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    className="flex min-h-[58px] w-full items-center gap-3 px-3.5 py-3 text-left text-base sm:gap-3.5 sm:px-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff0f5] text-[#e91e63] sm:h-10 sm:w-10">
                      <ReasonStarIcon />
                    </span>

                    <span className="flex-1 text-base font-semibold leading-5 text-black">
                      {reason.title}
                    </span>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#a94c64] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Expanded Content */}
                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="border-t border-pink-50 px-3.5 pb-3.5 pt-3 sm:px-4"
                  >
                    <p className="text-base leading-6 text-black">
                      {reason.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
