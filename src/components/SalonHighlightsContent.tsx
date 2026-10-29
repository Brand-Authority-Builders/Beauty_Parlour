
"use client";

import { useRef } from "react";
import {
  UsersRound,
  Heart,
  Star,
  Sparkles,
  Scissors,
  Hand,
  UserRound,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { SalonHighlightsData } from "@/lib/salonHighlights";

type Props = {
  data: SalonHighlightsData;
};

const iconMap = {
  UsersRound,
  Heart,
  Star,
  Sparkles,
  Scissors,
  Hand,
  UserRound,
};

export default function SalonHighlightsContent({ data }: Props) {
  const teamSliderRef = useRef<HTMLDivElement>(null);

  const scrollTeam = (direction: "left" | "right") => {
    if (!teamSliderRef.current) return;

    teamSliderRef.current.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading and description */}
        {/* <div className="mx-auto mb-16 max-w-5xl text-center sm:mb-20">
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl sm:leading-tight lg:text-6xl lg:leading-tight">
            {data.headingFirstLine} {data.headingSecondLine}
          </h2>

          {data.tagline && (
            <p className="mt-6 text-xl font-semibold leading-relaxed text-gray-700 sm:text-2xl">
              {data.tagline}
            </p>
          )}

          {data.description && (
            <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-gray-600 sm:text-xl sm:leading-9">
              {data.description}
            </p>
          )}
        </div> */}
        {/* Heading and description */}
<div className="mx-auto mb-16 max-w-5xl text-center sm:mb-20">
  <h2
    className="mx-auto max-w-[780px] text-3xl font-bold leading-[1.15] tracking-tight text-[#4d1130] sm:text-4xl lg:text-[44px]"
  >
    {data.headingFirstLine} {data.headingSecondLine}
  </h2>

          <div className="mx-auto mt-4 flex w-12 items-center justify-center gap-1">
            <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
          </div>

  {data.tagline && (
    <p className="mt-6 text-xl font-semibold leading-relaxed text-[#4d1130] sm:text-2xl">
      {data.tagline}
    </p>
  )}

  {data.description && (
    <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-[#4d1130] sm:text-xl sm:leading-9">
      {data.description}
    </p>
  )}
</div>

        {/* Employee slider */}
        {data.team?.length > 0 && (
          <div className="mb-20">
            <div className="mb-8 text-center">
              <h3 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Meet Our Team
              </h3>

              <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                Experienced professionals dedicated to your beauty and care.
              </p>
            </div>

            

            {/* Scrollable track */}
            <div
              ref={teamSliderRef}
              tabIndex={0}
              aria-label="Salon team members"
              className="overflow-x-auto overscroll-x-contain pb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
              style={{
                scrollbarWidth: "auto",
                scrollbarColor: "#ec4899 #fce7f3",
              }}
            >
              <div
                className={`flex w-max min-w-full snap-x snap-mandatory gap-5 px-1 ${
                  data.team.length <= 1
                    ? "justify-center"
                    : "justify-start"
                }`}
              >
                {data.team.map((member, index) => (
                  <article
                    key={`${member.name}-${index}`}
                    className="group relative w-[250px] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[280px]"
                  >
                    {/* Employee image */}
                    <div className="relative h-[330px] overflow-hidden bg-pink-50">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <UserRound
                            size={72}
                            className="text-pink-400"
                          />
                        </div>
                      )}

                      {/* Employee information overlay */}
                      <div className="absolute inset-0 flex flex-col justify-end overflow-y-auto bg-gradient-to-t from-black/95 via-black/65 to-black/10 p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                        <h4 className="text-xl font-bold">
                          {member.name}
                        </h4>

                        {member.role && (
                          <p className="mt-1 text-sm font-semibold text-pink-200">
                            {member.role}
                          </p>
                        )}

                        {member.experience && (
                          <p className="mt-3 text-sm leading-6">
                            {member.experience}
                          </p>
                        )}

                        {member.specialty && (
                          <p className="mt-2 text-sm leading-6">
                            <span className="font-semibold">
                              Specialty:{" "}
                            </span>
                            {member.specialty}
                          </p>
                        )}

                        {member.passion && (
                          <p className="mt-2 text-sm leading-6 text-gray-200">
                            {member.passion}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Always-visible employee name */}
                    <div className="min-h-[88px] p-4 text-center">
                      <h4 className="text-lg font-semibold text-gray-900">
                        {member.name}
                      </h4>

                      {member.role && (
                        <p className="mt-1 text-sm text-gray-600">
                          {member.role}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <p className="mt-2 text-center text-sm text-gray-500">
              Scroll horizontally to explore our team, or use the arrow
              buttons above.
            </p>
          </div>
        )}

        {/* Statistics */}
        {data.statistics?.length > 0 && (
          <div>
            <div className="mb-9 text-center">
              <h3 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                Our Achievements
              </h3>

              <p className="mt-3 text-base leading-7 text-gray-600 sm:text-lg">
                The trust and experience behind every visit.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data.statistics.map((stat, index) => {
                const Icon =
                  iconMap[stat.icon as keyof typeof iconMap] ?? Sparkles;

                return (
                  <article
                    key={`${stat.label}-${index}`}
                    className="relative rounded-2xl border border-pink-100 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-lg"
                  >
                    <div className="mb-5 flex justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                        <Icon size={30} />
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <p className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        {stat.value}
                      </p>

                      {stat.description && (
                        <div className="group relative inline-flex">
                          <button
                            type="button"
                            aria-label={`More information about ${stat.label}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-gray-400 transition hover:bg-pink-100 hover:text-pink-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                          >
                            <Info size={17} />
                          </button>

                          <div
                            role="tooltip"
                            className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-3 w-60 -translate-x-1/2 rounded-xl bg-gray-900 p-4 text-left text-sm font-normal leading-6 text-white opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                          >
                            {stat.description}

                            <span className="absolute left-1/2 top-full -translate-x-1/2 border-8 border-transparent border-t-gray-900" />
                          </div>
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-base font-medium text-gray-600">
                      {stat.label}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
