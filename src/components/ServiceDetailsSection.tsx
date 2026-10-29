
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  Flower2,
  Gem,
  Hand,
  Heart,
  Scissors,
  Sparkles,
  Waves,
} from "lucide-react";

type Service = {
  id: string;
  name: string;
  title: string;
  description: string;
  icon?: string;
  items: string[];
  image?: string;
  alt?: string;
};

type SubService = {
  id: string;
  name: string;
  description: string;
  subServices: SubService[];
};

type ServiceTreeResponse = {
  success: boolean;
  data?: {
    id: string;
    name: string;
    title: string;
    description: string;
    subServices: SubService[];
  };
  message?: string;
};

type ServiceDetailsSectionProps = {
  service: Service;
};

const serviceIcons: Record<string, typeof Gem> = {
  Gem,
  Heart,
  Scissors,
  Waves,
  Sparkles,
  Hand,
  Flower2,
};

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/+$/, "");

function NestedSubServices({
  services,
  depth = 0,
}: {
  services: SubService[];
  depth?: number;
}) {
  if (!services.length) return null;

  return (
    <div className={depth === 0 ? "mt-5 space-y-3" : "mt-3 space-y-3"}>
      {services.map((item) => (
        <div
          key={item.id}
          className="rounded-lg border border-[#f4d7e0] bg-white p-4"
        >
          <div className="flex items-start gap-2">
            

            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-[#842747]">
                {item.name}
              </h4>

              {item.description && (
                <p className="mt-2 text-sm leading-6 text-[#81767b]">
                  {item.description}
                </p>
              )}

              {item.subServices.length > 0 && (
                <NestedSubServices
                  services={item.subServices}
                  depth={depth + 1}
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ServiceDetailsSection({
  service,
}: ServiceDetailsSectionProps) {
  const items = service.items ?? [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [serviceTree, setServiceTree] = useState<SubService[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requestInProgress = useRef(false);
  const requestedServiceId = useRef<string | null>(null);

  const Icon = serviceIcons[service.icon ?? ""] ?? Gem;
  const activeItem = items[activeIndex];

  const loadServiceTree = useCallback(async () => {
    if (
      serviceTree !== null ||
      requestInProgress.current ||
      requestedServiceId.current === service.id
    ) {
      return;
    }

    requestInProgress.current = true;
    requestedServiceId.current = service.id;
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/services/${encodeURIComponent(service.id)}/tree`
      );

      const result: ServiceTreeResponse = await response.json();

      if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Unable to load sub-services.");
      }

      setServiceTree(result.data.subServices ?? []);
    } catch (err) {
      console.error("Failed to load service hierarchy:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load sub-services. Please try again."
      );

      requestedServiceId.current = null;
    } finally {
      requestInProgress.current = false;
      setLoading(false);
    }
  }, [service.id, serviceTree]);

  // Load details when the user clicks a service.
  function selectItem(index: number) {
    setActiveIndex(index);
    void loadServiceTree();
  }

  function retryLoading() {
    requestedServiceId.current = null;
    void loadServiceTree();
  }

  const activeSubService = serviceTree?.find(
    (subService) => subService.name === activeItem
  );

  // Reset the selected item and cached hierarchy if the parent service changes.
  useEffect(() => {
    setActiveIndex(0);
    setServiceTree(null);
    setError("");
    setLoading(false);
    requestInProgress.current = false;
    requestedServiceId.current = null;
  }, [service.id]);

  return (
    <section
      id="service-details"
      className="bg-white px-4 py-12 text-[#30252a] sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff0f3] text-[#b63d60]">
              <Icon size={23} strokeWidth={1.7} />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#842747] sm:text-3xl">
              {service.title}
            </h2>

            <div className="h-[3px] w-12 bg-[#b63d60]" />
          </div>

          <p className="mx-auto mt-5 text-sm leading-7 text-[#81767b] sm:text-base">
            {service.description}
          </p>

          <p className="mt-3 text-sm font-semibold leading-6 text-[#30252a]">
            Explore {items.length} sub-services in our {service.title} category.
          </p>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-6">
            {/* Mobile: horizontal sticky selector below the fixed site header.
                Desktop: vertical selector in the left column. */}
            <nav
              aria-label={`${service.title} sub-services`}
              className="sticky top-[80px] z-30 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 md:static md:z-auto md:mx-0 md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:p-0 md:shadow-none"
            >
              {items.map((item, index) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={`${service.id}-${item}`}
                    type="button"
                    onClick={() => selectItem(index)}
                    aria-pressed={isActive}
                    className={`group relative flex min-h-[52px] w-[175px] shrink-0 items-center justify-between gap-2 overflow-hidden rounded-lg border px-3 py-3 text-left text-xs transition sm:w-[200px] sm:text-sm md:min-h-12 md:w-full ${
                      isActive
                        ? "border-[#f4c4d1] bg-[#fff9fb] font-semibold text-[#842747] shadow-sm"
                        : "border-[#f2e9ec] bg-white text-[#51464b] hover:border-[#e7a8bb] hover:bg-[#fff9fb]"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute inset-y-0 left-0 w-[3px] rounded-r bg-[#b63d60]" />
                    )}

                    <span className="pl-1">{index + 1}. {item}</span>

                    <ChevronRight
                      size={15}
                      className="shrink-0 text-[#b9a4ad]"
                    />
                  </button>
                );
              })}
            </nav>

            <div
              className="min-h-64 min-w-0 rounded-xl border border-[#f0e6e9] bg-white p-4 shadow-[0_2px_12px_rgba(92,37,57,0.04)] sm:p-6 lg:p-7"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold tracking-tight text-[#542037] sm:text-2xl">
                  {activeItem}
                </h3>

                <Icon
                  size={19}
                  className="text-[#b63d60]"
                  strokeWidth={1.7}
                />
              </div>

              <div className="mt-2 h-px w-36 bg-[#e9a4b7]" />

              <p className="mt-4 text-sm leading-7 text-[#81767b]">
                {activeSubService?.description || service.description}
              </p>

              {loading && (
                <p role="status" className="mt-5 text-sm text-[#9e254b]">
                  Loading sub-service details...
                </p>
              )}

              {error && (
                <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4">
                  <p role="alert" className="text-sm text-red-700">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={retryLoading}
                    className="mt-3 text-sm font-semibold text-[#9e254b] underline"
                  >
                    Retry loading
                  </button>
                </div>
              )}

              {!loading && !error && serviceTree !== null && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-[#542037]">
                    {activeSubService?.subServices.length
                      ? `Explore ${activeItem}`
                      : `More about ${activeItem}`}
                  </h4>

                  {activeSubService?.subServices.length ? (
                    <NestedSubServices
                      services={activeSubService.subServices}
                    />
                  ) : (
                    <p className="mt-3 rounded-lg bg-[#fff9fb] p-4 text-sm leading-6 text-[#81767b]">
                      {activeSubService
                        ? "There are no further sub-services in this category yet."
                        : "Detailed information for this sub-service has not been added yet."}
                    </p>
                  )}
                </div>
              )}

              {!loading && !error && serviceTree === null && (
                <p className="mt-5 text-sm text-[#9a858d]">
                  Click a sub-service to load its details.
                </p>
              )}
            </div>
          </div>
        ) : (
          <p className="rounded-xl border border-[#f0e6e9] p-6 text-sm text-[#81767b]">
            Sub-services are not available for this service yet.
          </p>
        )}
      </div>
    </section>
  );
}
