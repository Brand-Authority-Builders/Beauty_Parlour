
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
};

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
  const currentTitle =
    activeReason?.visualTitle ?? data.defaultVisualTitle;
  const currentDescription =
    activeReason?.visualDescription ?? data.defaultVisualDescription;

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="overflow-hidden bg-[#fffafa] px-5 py-16 text-gray-950 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="mx-auto max-w-[1450px]">
        {/* Section heading */}
        <header className="w-full text-center">
          <h2
            id="why-choose-us-heading"
            className="mx-auto w-full max-w-[1400px] font-serif text-3xl font-bold leading-tight tracking-tight text-[#7b1028] sm:text-4xl lg:text-[58px]"
          >
            {data.heading}
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-5 flex max-w-md items-center justify-center gap-2"
          >
            <span className="h-0.5 flex-1 bg-gradient-to-r from-transparent to-[#ed1760]" />
            <span className="text-3xl leading-none text-[#ed1760]">
              ❧
            </span>
            <span className="h-0.5 flex-1 bg-gradient-to-l from-transparent to-[#ed1760]" />
          </div>

          <p className="mx-auto mt-5 max-w-5xl text-base leading-7 text-gray-700 sm:text-lg sm:leading-[1.7]">
            {data.description}
          </p>
        </header>

        {/* Two-column content */}
        <div className="mt-9 grid items-start gap-7 lg:grid-cols-2 lg:gap-7">
          {/* LEFT: Dynamic image and benefits */}
          <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
            <div className="relative h-[360px] overflow-hidden bg-[#fff0eb] sm:h-[470px] lg:h-[395px] xl:h-[450px]">
              <img
                key={currentImage}
                src={currentImage}
                alt={currentAlt}
                className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
              />

              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#fff0eb]/95 via-[#fff0eb]/65 to-transparent sm:from-[#fff0eb]/95 sm:via-[#fff0eb]/55" />

              {/* Dynamic branding and content */}
              <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-8 lg:px-6 xl:px-9">
                <p className="font-serif text-4xl italic leading-none text-[#8c1635] sm:text-5xl xl:text-6xl">
                  Rita&apos;s
                </p>

                <p className="mt-2 text-xl font-semibold text-[#d4145a] sm:text-2xl xl:text-3xl">
                  Beauty World
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <span className="h-px w-8 bg-[#ed1760]" />
                  <span className="text-xl text-[#ed1760]">❧</span>
                  <span className="h-px w-8 bg-[#ed1760]" />
                </div>

                <h3
                  key={currentTitle}
                  className="mt-4 max-w-[300px] font-serif text-xl font-semibold leading-snug text-[#52101f] sm:text-2xl xl:text-3xl"
                >
                  {currentTitle}
                </h3>

                <p className="mt-3 max-w-[300px] text-sm leading-6 text-[#52101f] sm:text-base">
                  {currentDescription}
                </p>
              </div>
            </div>

            {/* Pink benefits strip */}
            <div className="grid grid-cols-4 bg-gradient-to-r from-[#e76b89] to-[#e84970] px-2 py-5 text-white sm:px-4 sm:py-6">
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
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#e91e63] sm:h-16 sm:w-16">
                      <Icon
                        className="h-7 w-7 sm:h-9 sm:w-9"
                        strokeWidth={1.5}
                      />
                    </span>

                    <p className="mt-3 whitespace-pre-line text-[10px] font-medium leading-snug sm:text-sm lg:text-xs xl:text-sm">
                      {benefit.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Expandable reasons */}
          <div className="space-y-3">
            {reasons.map((reason, index) => {
              const Icon = iconMap[reason.icon] ?? Sparkles;
              const isOpen = activeIndex === index;
              const panelId = `why-reason-panel-${index}`;

              return (
                <article
                  key={`${reason.title}-${index}`}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#ff648b] bg-white"
                      : "border-[#f9d5df] bg-white/60 hover:border-pink-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    className="flex min-h-[64px] w-full items-center gap-3 px-4 py-3 text-left sm:gap-4 sm:px-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff0f5] text-[#e91e63]">
                      <Icon size={27} strokeWidth={1.7} />
                    </span>

                    <span className="flex-1 text-sm font-bold text-gray-950 sm:text-lg">
                      {reason.title}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#e91e63] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Expanded content */}
                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="border-t border-pink-50 px-4 pb-4 pt-3 sm:px-5"
                  >
                    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_170px] sm:items-center">
                      <p className="text-sm leading-6 text-gray-700 sm:text-base sm:leading-[1.65]">
                        {reason.description}
                      </p>

                      <img
                        src={reason.image}
                        alt={reason.alt}
                        loading="lazy"
                        className="h-32 w-full rounded-xl object-cover sm:h-[92px]"
                      />
                    </div>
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
