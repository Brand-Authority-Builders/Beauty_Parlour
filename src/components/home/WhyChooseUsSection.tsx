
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

const defaultImage =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90";

const reasons = [
  {
    title: "Expert & Experienced Team",
    icon: UsersRound,
    description:
      "Our skilled beauty professionals bring years of experience and the latest techniques to give you safe, stunning and long-lasting results.",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1400&q=90",
    alt: "Professional makeup artist working on a beauty look",
    visualTitle: "Expert Beauty Professionals",
    visualDescription:
      "Experienced hands, professional techniques, and personalized beauty care.",
  },
  {
    title: "Premium Quality Products",
    icon: PackageCheck,
    description:
      "We select quality beauty and skincare products to complement your treatments. Our team helps you choose suitable services based on your preferences and needs.",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=1400&q=90",
    alt: "Beauty products and skincare essentials",
    visualTitle: "Premium Beauty Products",
    visualDescription:
      "Quality products chosen to complement your beauty and skincare routine.",
  },
  {
    title: "Wide Range of Services",
    icon: Sparkles,
    description:
      "From hair styling and skincare to bridal makeup and nail care, explore a variety of beauty services in one convenient location.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=90",
    alt: "Modern beauty salon interior",
    visualTitle: "Beauty, All in One Place",
    visualDescription:
      "Explore hair, skin, bridal, nail, and other beauty services.",
  },
  {
    title: "Personalized Care",
    icon: UserRound,
    description:
      "Every client has different preferences. We take the time to understand your goals and recommend a beauty experience tailored to you.",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1400&q=90",
    alt: "Personalized beauty care",
    visualTitle: "Care Made for You",
    visualDescription:
      "Beauty experiences tailored to your preferences and individual needs.",
  },
  {
    title: "Hygienic & Safe Environment",
    icon: ShieldCheck,
    description:
      "We emphasize clean workspaces, careful tool handling, and hygienic salon practices to help you feel comfortable throughout your visit.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=90",
    alt: "Clean and relaxing spa environment",
    visualTitle: "Your Comfort Matters",
    visualDescription:
      "A comfortable salon experience with attention to cleanliness and care.",
  },
  {
    title: "Latest Techniques & Trends",
    icon: Clock,
    description:
      "Discover contemporary hairstyles, makeup looks, and beauty treatments, with recommendations based on your individual style.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1400&q=90",
    alt: "Contemporary beauty styling",
    visualTitle: "Modern Beauty Techniques",
    visualDescription:
      "Discover contemporary styles and beauty treatments for your look.",
  },
  {
    title: "Affordable Luxury",
    icon: Heart,
    description:
      "Explore beauty services for different needs and budgets. Our team can help you understand the available options before your appointment.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=90",
    alt: "Relaxing facial treatment",
    visualTitle: "Luxury Within Reach",
    visualDescription:
      "Explore services and options that suit your beauty needs and budget.",
  },
  {
    title: "100% Customer Satisfaction",
    icon: ThumbsUp,
    description:
      "Your comfort and experience matter to us. We welcome your feedback and work to make every salon visit a positive one.",
    image:
      "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1400&q=90",
    alt: "Beauty and wellness experience",
    visualTitle: "Your Happiness Comes First",
    visualDescription:
      "Your comfort, feedback, and experience matter to us.",
  },
];

const benefits = [
  { icon: Gem, label: "Expert &\nExperienced Team" },
  { icon: Leaf, label: "Premium\nQuality Products" },
  { icon: ShieldCheck, label: "Hygienic &\nSafe Environment" },
  { icon: Heart, label: "100% Customer\nSatisfaction" },
];

export default function WhyChooseUsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const activeReason =
    activeIndex === null ? null : reasons[activeIndex];

  const currentImage = activeReason?.image ?? defaultImage;
  const currentAlt =
    activeReason?.alt ?? "Elegant beauty salon interior";

  const currentTitle =
    activeReason?.visualTitle ?? "Your Beauty, Our Passion";

  const currentDescription =
    activeReason?.visualDescription ??
    "Discover your beauty with us.";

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
            <span className="block whitespace-nowrap">
            Why customers get beauty services
            </span>
            <span className="block whitespace-nowrap">
            from Rita&apos;s Beauty World in Raipur?
            </span>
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
            At Rita&apos;s Beauty World, we focus on delivering confidence,
            care and outstanding results. Our clients choose us because we
            combine expert hands, premium products and a relaxing experience
            — giving you salon-quality beauty and wellness right here in
            Raipur.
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

              {/* Soft overlay for readable text */}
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
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.label}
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
              const Icon = reason.icon;
              const isOpen = activeIndex === index;
              const panelId = `why-reason-panel-${index}`;

              return (
                <article
                  key={reason.title}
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
