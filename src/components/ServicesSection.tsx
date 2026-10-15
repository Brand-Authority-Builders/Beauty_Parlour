
"use client";

import { useState } from "react";
import {
  ChevronRight,
  CircleCheck,
  Scissors,
  Sparkles,
  Heart,
  Hand,
  Flower2,
  Gem,
  Waves,
} from "lucide-react";

import type { Service } from "@/types/service";

const iconMap = {
  Scissors,
  Sparkles,
  Heart,
  Hand,
  Flower2,
  Gem,
  Waves,
};

type ServicesSectionProps = {
  services: Service[];
  heading?: string;
  description?: string;
};

export default function ServicesSection({
  services,
  heading = "Services offered by Rita's Beauty World",
  description = "At Rita's Beauty World, we offer a wide range of premium beauty and salon services designed to enhance your natural beauty and leave you feeling confident and refreshed.",
}: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState(
    services[0]?.id ?? ""
  );

  const activeService =
    services.find(
      (service) => service.id === activeServiceId
    ) ?? services[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#fffafa] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mx-auto max-w-[1420px]">
        <header className="text-center">
          <h2
            id="services-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-[#490c27] sm:text-4xl lg:text-6xl"
          >
            <span className="text-[#ed3b82]">❧</span>{" "}
            {heading}{" "}
            <span className="text-[#ed3b82]">❧</span>
          </h2>

          <div className="mx-auto mt-4 flex w-14 items-center gap-1">
            <span className="h-1 flex-1 rounded-full bg-[#ec1760]" />
            <span className="h-1 w-1 rounded-full bg-[#ec1760]" />
          </div>

          <p className="mx-auto mt-4 max-w-4xl text-base leading-7 text-gray-600 sm:text-lg">
            {description}
          </p>
        </header>

        {services.length === 0 ? (
          <p className="mt-10 text-center text-gray-600">
            No services are available for this page yet.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[335px_minmax(0,1fr)]">
            <nav
              aria-label="Beauty service categories"
              className="flex flex-col gap-3"
            >
              {services.map((service) => {
                const Icon =
                  iconMap[
                    service.icon as keyof typeof iconMap
                  ] ?? Sparkles;

                const isActive =
                  activeService?.id === service.id;

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() =>
                      setActiveServiceId(service.id)
                    }
                    aria-pressed={isActive}
                    className={`group flex min-h-[82px] w-full items-center gap-4 rounded-2xl border px-4 py-3 text-left shadow-[0_3px_12px_rgba(65,20,40,0.06)] transition-all duration-200 sm:px-5 ${
                      isActive
                        ? "border-pink-200 bg-pink-50"
                        : "border-gray-100 bg-white hover:border-pink-200 hover:bg-pink-50/50"
                    }`}
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#fff0f5] text-[#e91e63]">
                      <Icon size={27} strokeWidth={1.7} />
                    </span>

                    <span className="flex-1 text-base font-semibold text-gray-900 sm:text-lg">
                      {service.name}
                    </span>

                    <ChevronRight
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isActive
                          ? "translate-x-1 text-[#e91e63]"
                          : "text-gray-800 group-hover:translate-x-1"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {activeService && (
              <article
                key={activeService.id}
                className="relative isolate grid min-w-0 gap-8 overflow-hidden rounded-[26px] border border-white bg-white/80 p-6 shadow-[0_5px_24px_rgba(65,20,40,0.07)] sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6 xl:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-8 top-8 -z-10 h-6 w-6 rounded-full bg-pink-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-16 top-16 -z-10 h-3 w-3 rounded-full bg-pink-100"
                />

                <div className="relative z-10 flex min-w-0 flex-col">
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#fff0f5] text-[#e91e63]">
                      {(() => {
                        const Icon =
                          iconMap[
                            activeService.icon as keyof typeof iconMap
                          ] ?? Sparkles;

                        return (
                          <Icon
                            size={34}
                            strokeWidth={1.6}
                          />
                        );
                      })()}
                    </span>

                    <div>
                      <h3 className="text-2xl font-bold text-[#d4145a] sm:text-3xl">
                        {activeService.title}
                      </h3>
                      <span className="mt-3 block h-0.5 w-10 bg-[#ed1760]" />
                    </div>
                  </div>

                  <p className="mt-6 text-[15px] leading-[1.85] text-gray-800 sm:text-base">
                    {activeService.description}
                  </p>

                  <h4 className="mt-6 font-semibold text-[#e91e63]">
                    Services include:
                  </h4>

                  <ul className="mt-4 space-y-3">
                    {activeService.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-gray-900 sm:text-base"
                      >
                        <CircleCheck
                          className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#ed1760]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative flex min-w-0 items-center">
                  <div className="relative h-[320px] w-full overflow-hidden rounded-[24px] bg-pink-50 sm:h-[430px] lg:h-[min(100%,520px)] lg:min-h-[430px]">
                    <img
                      src={activeService.image}
                      alt={activeService.alt}
                      className="h-full w-full object-cover transition-opacity duration-300"
                      loading="lazy"
                    />
                  </div>
                </div>
              </article>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
