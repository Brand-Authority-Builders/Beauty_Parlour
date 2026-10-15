
"use client";

import { useState } from "react";
import {
  UsersRound,
  Heart,
  Star,
  Sparkles,
  Scissors,
  Hand,
  UserRound,
  Info,
  X,
} from "lucide-react";


const team = [
  {
    name: "Rita Sahu",
    role: "Founder & Owner",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85",
    experience: "15+ Years Experience",
    specialty: "Expert in Bridal & Skin Treatments",
    passion: "Passionate About Client Satisfaction",
  },
  {
    name: "Neha Verma",
    role: "Senior Makeup Artist",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85",
    experience: "8+ Years Experience",
    specialty: "Bridal & Party Makeup",
    passion: "Creating Beautiful Makeovers",
  },
  {
    name: "Priya Sharma",
    role: "Hair Stylist",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=85",
    experience: "7+ Years Experience",
    specialty: "Hair Styling & Coloring",
    passion: "Helping Clients Find Their Style",
  },
  {
    name: "Anjali Patel",
    role: "Skin Care Specialist",
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=700&q=85",
    experience: "6+ Years Experience",
    specialty: "Facials & Skincare",
    passion: "Supporting Healthy-Looking Skin",
  },
  {
    name: "Kavita Yadav",
    role: "Nail Artist",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85",
    experience: "5+ Years Experience",
    specialty: "Nail Art & Nail Care",
    passion: "Creating Unique Nail Designs",
  },
  {
    name: "Pooja Soni",
    role: "Beauty Therapist",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=85",
    experience: "6+ Years Experience",
    specialty: "Beauty & Body Treatments",
    passion: "Making Every Visit Relaxing",
  },
];


const statistics = [
  {
    value: "25,000+",
    label: "Happy Clients",
    icon: UserRound,
    description:
      "A sample milestone representing clients served by the salon.",
  },
  {
    value: "10,000+",
    label: "Bridal Makeovers",
    icon: Sparkles,
    description:
      "A sample milestone for bridal makeup and makeover services.",
  },
  {
    value: "15,000+",
    label: "Hair Transformations",
    icon: Scissors,
    description:
      "A sample milestone for haircuts, styling, and hair treatments.",
  },
  {
    value: "20,000+",
    label: "Skin Treatments",
    icon: Heart,
    description:
      "A sample milestone for facials and skincare services.",
  },
  {
    value: "12,000+",
    label: "Nail Services",
    icon: Hand,
    description:
      "A sample milestone for manicure, pedicure, and nail art services.",
  },
  {
    value: "18,000+",
    label: "Hair Removal Sessions",
    icon: Sparkles,
    description:
      "A sample milestone for salon hair removal services.",
  },
  {
    value: "8+",
    label: "Years of Excellence",
    icon: UsersRound,
    description:
      "An example of the salon's years of experience. Verify before publishing.",
  },
  {
    value: "4.9/5",
    label: "Google Rating",
    icon: Star,
    description:
      "Illustrative rating from the reference design. Replace with verified current rating data.",
  },
];

export default function BestMakeupArtist() {
  const [selectedStat, setSelectedStat] = useState<
    (typeof statistics)[number] | null
  >(null);

  return (
    <section
      className="overflow-hidden bg-[#fffafa] px-5 py-16 text-gray-950 sm:px-8 sm:py-20 lg:px-12"
      aria-labelledby="salon-intro-heading"
    >
      <div className="mx-auto max-w-[1420px]">
        {/* Introduction */}
        <header className="relative mx-auto max-w-5xl text-center">
          <div
            aria-hidden="true"
            className="mb-5 text-4xl leading-none text-[#ed3b82]"
          >
            ❧
          </div>

          <h2
            id="salon-intro-heading"
            className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-[#650f27] sm:text-5xl lg:text-6xl"
          >
            Best Makeup Artist
            <br className="hidden sm:block" /> Near Me in Raipur
          </h2>

          <div className="mx-auto mt-5 h-0.5 w-12 bg-[#ed1760]" />

          <p className="mt-5 text-base leading-relaxed text-gray-800 sm:text-lg">
            The best beauty parlour and salon near you in Raipur is
            Rita&apos;s Beauty World.
          </p>

          <p className="mx-auto mt-5 max-w-4xl text-sm leading-7 text-gray-700 sm:text-base sm:leading-8">
            Looking for the best makeup artist near you in Raipur?
            Rita's Beauty World is your destination for flawless, long-lasting makeup that enhances your natural beauty and makes you feel confident for every occasion.

            From bridal makeup to party looks, our expert makeup artists use premium products and the latest techniques to create looks that are elegant, stunning, and picture-perfect.
          </p>
        </header>

        
        {/* Team members */}
        <div className="mt-12 grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-4">
        {team.map((member) => (
            <article
            key={member.name}
            className="group relative isolate min-w-0 overflow-hidden rounded-xl border border-pink-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
            {/* Employee portrait */}
            <div className="relative h-52 overflow-hidden bg-[#f9e5e5] sm:h-60 lg:h-[225px] xl:h-[255px]">
                <img
                src={member.image}
                alt={`${member.name}, ${member.role}`}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Hover information overlay */}
                <div
                className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#421416]/95 via-[#421416]/85 to-[#421416]/10 p-3 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 sm:p-4"
                >
                <p className="text-base font-bold sm:text-lg">
                    {member.name}
                </p>

                <p className="mt-1 text-xs text-white/90 sm:text-sm">
                    {member.role}
                </p>

                <span className="my-3 h-0.5 w-8 bg-pink-400" />

                <div className="space-y-3 text-xs leading-relaxed sm:text-sm">
                    <p className="flex items-start gap-2">
                    <UserRound className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{member.experience}</span>
                    </p>

                    <p className="flex items-start gap-2">
                    <Star className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{member.specialty}</span>
                    </p>

                    <p className="flex items-start gap-2">
                    <Heart className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{member.passion}</span>
                    </p>
                </div>

                {/* <a
                    href={`/about#${member.name
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                    className="mt-4 block rounded-lg bg-gradient-to-r from-[#f43f78] to-[#e91e63] px-2 py-2.5 text-center text-xs font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm"
                >
                    View Profile
                </a> */}
                </div>
            </div>

            {/* Always-visible employee name and role */}
            <div className="px-2 py-4 text-center sm:px-3">
                <h3 className="text-sm font-bold text-gray-950 sm:text-base">
                {member.name}
                </h3>

                <p className="mt-1.5 text-xs leading-5 text-gray-600 sm:text-sm">
                {member.role}
                </p>
            </div>
            </article>
        ))}
        </div>


        {/* Statistics */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-5 lg:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                className="relative flex min-h-[170px] flex-col items-center justify-center rounded-xl border border-pink-50 bg-white/70 px-3 py-6 text-center shadow-[0_3px_14px_rgba(90,25,45,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:min-h-[190px] sm:py-8"
              >
                <button
                  type="button"
                  onClick={() => setSelectedStat(stat)}
                  aria-label={`More information about ${stat.label}`}
                  className="absolute right-3 top-3 rounded-full p-1 text-gray-500 transition hover:bg-pink-50 hover:text-[#e91e63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                >
                  <Info size={17} strokeWidth={1.7} />
                </button>

                <Icon
                  className="h-11 w-11 text-[#ed1760] sm:h-12 sm:w-12"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />

                <p className="mt-4 font-serif text-3xl font-bold tracking-tight text-[#e91e63] sm:text-4xl">
                  {stat.value}
                </p>

                <h3 className="mt-2 text-sm font-medium text-gray-800 sm:text-base">
                  {stat.label}
                </h3>
              </article>
            );
          })}
        </div>
      </div>

      {/* Statistics information dialog */}
      {selectedStat && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5"
          onClick={() => setSelectedStat(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="stat-dialog-title"
            className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStat(null)}
              aria-label="Close information"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
            >
              <X size={20} />
            </button>

            <p className="text-sm font-semibold uppercase tracking-wider text-[#e91e63]">
              Salon statistics
            </p>

            <h3
              id="stat-dialog-title"
              className="mt-3 pr-6 text-2xl font-bold text-[#650f27]"
            >
              {selectedStat.value} {selectedStat.label}
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              {selectedStat.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
