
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
  const currentTitle = activeReason?.visualTitle ?? data.defaultVisualTitle;
  const currentDescription =
    activeReason?.visualDescription ?? data.defaultVisualDescription;

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="overflow-hidden bg-[#fffafa] px-4 py-12 text-gray-950 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <header className="mx-auto max-w-4xl text-center">
          <h2
            id="why-choose-us-heading"
            className="mx-auto max-w-[780px] text-3xl font-bold leading-[1.15] tracking-tight text-[#4d1130] sm:text-4xl lg:text-[44px]"
          >
            {data.heading}
          </h2>

          <div className="mx-auto mt-4 flex w-12 items-center justify-center gap-1">
            <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
          </div>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-[#4d1130] sm:text-lg sm:leading-8">
            {data.description}
          </p>
        </header>

        {/* Two-column content */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2 lg:gap-6">
          {/* LEFT: Dynamic image and benefits */}
          <div className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
            {/* Dynamic image */}
            <div className="relative h-[300px] overflow-hidden bg-[#fff0eb] sm:h-[350px] lg:h-[330px] xl:h-[360px]">
              {currentImage && (
                <img
                  key={currentImage}
                  src={currentImage}
                  alt={currentAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300"
                />
              )}

              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#fff0eb]/95 via-[#fff0eb]/65 to-transparent sm:via-[#fff0eb]/55" />

              {/* Dynamic branding and content */}
              <div className="absolute inset-0 flex flex-col justify-center px-5 sm:px-7 lg:px-6 xl:px-8">
                <p className="font-serif text-3xl italic leading-none text-[#8c1635] sm:text-4xl">
                  Rita&apos;s
                </p>

                <p className="mt-1.5 text-lg font-semibold text-[#d4145a] sm:text-xl">
                  Beauty World
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <span className="h-px w-7 bg-[#ed1760]" />
                  <span className="text-lg text-[#ed1760]">❧</span>
                  <span className="h-px w-7 bg-[#ed1760]" />
                </div>

                <h3
                  key={currentTitle}
                  className="mt-3 max-w-[280px] font-serif text-xl font-semibold leading-snug text-[#52101f] sm:text-2xl"
                >
                  {currentTitle}
                </h3>

                <p className="mt-2 max-w-[280px] text-sm leading-6 text-[#52101f] sm:text-base">
                  {currentDescription}
                </p>
              </div>
            </div>

            {/* Benefits strip */}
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

                    <p className="mt-2 whitespace-pre-line text-[10px] font-medium leading-snug sm:text-xs lg:text-[11px] xl:text-xs">
                      {benefit.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Expandable reasons */}
          <div className="space-y-2.5">
            {reasons.map((reason, index) => {
              const Icon = iconMap[reason.icon] ?? Sparkles;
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
                    className="flex min-h-[58px] w-full items-center gap-3 px-3.5 py-3 text-left sm:gap-3.5 sm:px-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff0f5] text-[#e91e63] sm:h-10 sm:w-10">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>

                    <span className="flex-1 text-sm font-semibold leading-5 text-[#4d1130] sm:text-base">
                      {reason.title}
                    </span>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#a94c64] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Expanded content */}
                  <div
                    id={panelId}
                    hidden={!isOpen}
                    className="border-t border-pink-50 px-3.5 pb-3.5 pt-3 sm:px-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_135px] sm:items-center">
                      <p className="text-sm leading-6 text-gray-700">
                        {reason.description}
                      </p>

                      {reason.image && (
                        <img
                          src={reason.image}
                          alt={reason.alt}
                          loading="lazy"
                          className="h-28 w-full rounded-lg object-cover sm:h-[86px]"
                        />
                      )}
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
