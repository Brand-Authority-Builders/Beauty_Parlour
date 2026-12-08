"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Star,
} from "lucide-react";

import type { HeroData } from "@/lib/heroes";
import AppointmentModal from "@/components/AppointmentModal";
import Link from "next/link";

type Props = {
  data: HeroData;
};

const avatarColors = [
  "from-rose-200 to-rose-300",
  "from-amber-200 to-amber-300",
  "from-orange-200 to-orange-300",
];

export default function HeroContent({ data }: Props) {
  const [expanded, setExpanded] = useState(false);

  const hasServiceTable =
    Array.isArray(data.serviceTable) &&
    data.serviceTable.length > 0;

  const canExpand =
    data.description.length > 2 || hasServiceTable;

  return (
    <main className="relative isolate bg-[#fff8f6] text-white">

      {/* Background Image */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 z-[-2] h-[680px] w-full bg-cover bg-center bg-no-repeat sm:h-[760px] lg:h-[820px]"
        style={{
          backgroundImage: `url("${data.imageUrl}")`,
        }}
      />

      {/* Dark Background Overlay */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 z-[-1] h-[680px] w-full bg-black/55 sm:h-[760px] lg:h-[820px]"
      />

      {/* Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 z-[-1] h-[680px] w-full bg-gradient-to-r from-black/85 via-black/60 to-black/25 sm:h-[760px] lg:h-[820px]"
      />

      {/* Hero Content */}
      <section className="relative z-10 mx-auto w-full max-w-[1720px] px-6 pb-0 pt-0 sm:px-10 lg:px-[7.5%]">

        <div className="w-full max-w-[840px]">

          {/* Google Reviews */}
          <Link
            href="/#reviews"
            className="mt-8 mb-4 inline-flex items-center gap-4 rounded-md text-base transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:mt-10 sm:mb-5"
          >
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

              <p className="mt-1 text-base text-white/90">
                {data.reviewCount} Google Reviews
              </p>
            </div>
          </Link>

          {/* H1 Hero Heading */}
          <h1 className="max-w-[850px] text-[32px] font-bold leading-tight tracking-tight sm:text-[42px]">
            {data.headingLines.map((line, index) => (
              <span key={`${line}-${index}`}>
                {index > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>

          {/* Description and Service Table */}
          {!expanded ? (
            <div className="mt-4 max-w-[840px] space-y-3 text-base leading-[1.75] text-white/90 sm:mt-5 sm:space-y-4">
              {data.description.slice(0, 2).map((paragraph, index) => (
                <p key={`${index}-${paragraph}`}>
                  {paragraph}
                </p>
              ))}
            </div>
          ) : (
            <div className="mt-5 w-full max-w-[1000px] rounded-2xl border border-white/15 bg-[#171717]/95 p-5 text-white shadow-2xl sm:mt-6 sm:p-7">

              {/* Expanded Description */}
              <div className="space-y-4 text-base leading-[1.8] text-white/95">
                {data.description.map((paragraph, index) => (
                  <p key={`${index}-${paragraph}`}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Service Table */}
              {hasServiceTable && (
                <div className="mt-6 w-full overflow-hidden rounded-xl border border-white/20 bg-white text-stone-800 shadow-xl">

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] border-collapse text-left text-base">

                      <caption className="sr-only">
                        Beauty service categories and specific services offered by Rita’s Beauty World
                      </caption>

                      <thead>
                        <tr className="bg-[#ffe8e6] text-stone-900">
                          <th
                            scope="col"
                            className="w-[30%] border-b border-r border-rose-200 px-4 py-4 font-bold sm:px-5"
                          >
                            Beauty Service Category
                          </th>

                          <th
                            scope="col"
                            className="border-b border-rose-200 px-4 py-4 font-bold sm:px-5"
                          >
                            Specific Services Offered by Rita’s Beauty World
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {data.serviceTable!.map((row, rowIndex) => (
                          <tr
                            key={row.category}
                            className={`transition-colors hover:bg-rose-50 ${
                              rowIndex % 2 === 0
                                ? "bg-white"
                                : "bg-[#fffaf9]"
                            }`}
                          >
                            <th
                              scope="row"
                              className="border-b border-r border-stone-200 px-4 py-4 align-top font-semibold text-stone-900 sm:px-5"
                            >
                              {row.category}
                            </th>

                            <td className="border-b border-stone-200 px-4 py-4 leading-7 text-stone-700 sm:px-5">
                              {row.services.join(", ")}
                            </td>
                          </tr>
                        ))}
                      </tbody>

                    </table>
                  </div>

                  <p className="border-t border-stone-100 bg-[#fff8f6] px-4 py-2 text-base text-stone-500">
                    Scroll horizontally to view the complete table on smaller screens.
                  </p>

                </div>
              )}

              {/* Read Less */}
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded(false)}
                className="mt-6 inline-flex items-center gap-2 text-base font-bold text-white underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                Read less
                <ChevronUp className="h-4 w-4" />
              </button>

            </div>
          )}

          {/* Read More */}
          {!expanded && canExpand && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded(true)}
              className="mt-4 inline-flex items-center gap-2 text-base font-bold text-white underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              Read more
              <ChevronDown className="h-4 w-4" />
            </button>
          )}

        </div>

        {/* Appointment Form */}
        <div className="relative z-10 mt-6 w-full">
          <AppointmentModal />
        </div>

      </section>
    </main>
  );
}