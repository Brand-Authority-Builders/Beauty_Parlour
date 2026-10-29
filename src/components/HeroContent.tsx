
"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Star } from "lucide-react";
import type { HeroData } from "@/lib/heroes";

type Props = {
  data: HeroData;
};

const avatarColors = [
  "from-rose-200 to-rose-300",
  "from-amber-200 to-amber-300",
  "from-orange-200 to-orange-300"
];

export default function HeroContent({ data }: Props) {
  const [expanded, setExpanded] = useState(false);

  const visibleDescriptions = expanded
    ? data.description
    : data.description.slice(0, 2);

  return (
    <main className="relative min-h-[85vh] overflow-hidden bg-[#15120f] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url("${data.imageUrl}")`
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

      <section className="relative z-10 mx-auto flex min-h-[85vh] w-full max-w-[1720px] items-center px-6 py-6 sm:px-10 sm:py-8 lg:px-[7.5%] lg:py-8">
        <div className="w-full max-w-[840px]">
          <div className="mb-8 flex items-center gap-4 sm:mb-10">
            <div className="flex -space-x-3">
              {data.reviewerInitials.map((initials, index) => (
                <div
                  key={`${initials}-${index}`}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${
                    avatarColors[index % avatarColors.length]
                  } text-lg font-semibold text-stone-800 shadow-lg`}
                  aria-label={`Reviewer ${initials}`}
                >
                  {initials}
                </div>
              ))}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold leading-none">
                  {data.rating}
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
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-1 text-sm text-white/90">
                {data.reviewCount} Google Reviews
              </p>
            </div>
          </div>

          <h1 className="max-w-[850px] text-[clamp(2.8rem,6.2vw,5.9rem)] font-bold leading-[1.04] tracking-[-0.045em]">
            {data.headingLines.map((line, index) => (
              <span key={`${line}-${index}`}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>

          <div className="mt-8 max-w-[680px] space-y-4 text-base leading-[1.75] text-white/90 sm:mt-10 sm:text-lg">
            {visibleDescriptions.map((paragraph, index) => (
              <p key={`${index}-${paragraph}`}>{paragraph}</p>
            ))}
          </div>

          {data.description.length > 2 && (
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
          )}
        </div>
      </section>
    </main>
  );
}
