
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Scissors,
  Sparkles,
  Heart,
  Hand,
  Flower2,
  Gem,
  Waves,
  Droplet,
  Droplets,
  Brush,
  CircleDot,
} from "lucide-react";

type SubService =
  | string
  | {
      id?: string;
      name?: string;
      title?: string;
      description?: string;
      items?: Array<string | SubService>;
      subservices?: Array<string | SubService>;
      subServices?: Array<string | SubService>;
    };

type Service = {
  id: string;
  page?: string[];
  name: string;
  title: string;
  description?: string;
  icon?: string;
  image?: string;
  alt?: string;
  items?: Array<string | SubService>;
  subcategories?: Array<string | SubService>;
  subservices?: Array<string | SubService>;
  subServices?: Array<string | SubService>;
};

type ApiResponse = {
  success: boolean;
  data: Service[];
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

type ServicesSectionProps = {
  services?: Service[];
  heading?: string;
  description?: string;
};

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/+$/, "") + "/api/services";

const PAGE_BY_SERVICE: Record<string, string> = {
  hair: "hair",
  skin: "facial",
  facial: "facial",
  makeup: "makeup",
  bridal: "makeup",
  nails: "home",
  removal: "home",
  body: "home",
};

const iconMap: Record<string, typeof Scissors> = {
  Scissors,
  Sparkles,
  Heart,
  Hand,
  Flower2,
  Gem,
  Waves,
  Droplet,
  Droplets,
  Brush,
};

function getName(item: SubService): string {
  if (typeof item === "string") return item;
  return item.name || item.title || "Treatment";
}

function getDescription(item: SubService): string {
  if (typeof item === "string") return "";
  return item.description || "";
}

function getNestedItems(item: SubService): SubService[] {
  if (typeof item === "string") return [];
  return item.subServices ?? item.subservices ?? item.items ?? [];
}

function getSubcategories(service?: Service): SubService[] {
  if (!service) return [];

  return (
    service.subcategories ??
    service.subServices ??
    service.subservices ??
    service.items ??
    []
  );
}

export default function ServicesSection({
  services: initialServices = [],
  heading = "Services offered by Rita's Beauty World",
  description,
}: ServicesSectionProps) {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [activeServiceId, setActiveServiceId] = useState(
    initialServices[0]?.id ?? ""
  );
  const [activeSubService, setActiveSubService] = useState("");
  const [expandedIndex, setExpandedIndex] = useState<number>(0);
  const [readMoreKey, setReadMoreKey] = useState("");
  const [categoryDetails, setCategoryDetails] = useState<Service | null>(null);

  const [loadingMain, setLoadingMain] = useState(false);
  const [loadingCategory, setLoadingCategory] = useState(false);
  const [mainError, setMainError] = useState("");
  const [categoryError, setCategoryError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      setLoadingMain(true);
      setMainError("");

      try {
        const response = await fetch(API_BASE, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch services");
        }

        const result: ApiResponse = await response.json();

        if (!result.success) {
          throw new Error("Service request failed");
        }

        const data = result.data ?? [];

        setServices(data);

        setActiveServiceId((current) =>
          data.some((service) => service.id === current)
            ? current
            : data[0]?.id ?? ""
        );
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setMainError(
            "Unable to load services. Please check the backend."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingMain(false);
        }
      }
    }

    void loadServices();

    return () => controller.abort();
  }, []);

  const activeService = useMemo(
    () =>
      services.find((service) => service.id === activeServiceId) ??
      services[0],
    [services, activeServiceId]
  );

  const activeServiceNumber =
    Math.max(
      0,
      services.findIndex((service) => service.id === activeService?.id)
    ) + 1;

  const loadCategory = useCallback(
    async (service: Service, signal: AbortSignal) => {
      setLoadingCategory(true);
      setCategoryError("");

      try {
        const serviceKey =
          `${service.id} ${service.name}`.toLowerCase();

        const page =
          PAGE_BY_SERVICE[service.id.toLowerCase()] ??
          (serviceKey.includes("hair")
            ? "hair"
            : serviceKey.includes("skin") ||
                serviceKey.includes("facial")
              ? "facial"
              : serviceKey.includes("makeup") ||
                  serviceKey.includes("bridal")
                ? "makeup"
                : "home");

        const response = await fetch(`${API_BASE}/${page}`, {
          cache: "no-store",
          signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load category");
        }

        const result: ApiResponse = await response.json();

        if (!result.success) {
          throw new Error("Category request failed");
        }

        const categoryRecords = result.data ?? [];

        const matchingService =
          categoryRecords.find(
            (item) => item.id === service.id
          ) ??
          categoryRecords.find(
            (item) =>
              item.name.toLowerCase() === service.name.toLowerCase()
          );

        const treeResponse = await fetch(
          `${API_BASE}/${encodeURIComponent(service.id)}/tree`,
          {
            cache: "no-store",
            signal,
          }
        );

        if (!treeResponse.ok) {
          throw new Error("Unable to load subservice hierarchy");
        }

        const treeResult: ServiceTreeResponse =
          await treeResponse.json();

        if (!treeResult.success || !treeResult.data) {
          throw new Error(
            treeResult.message ||
              "Subservice hierarchy request failed"
          );
        }

        if (signal.aborted) return;

        const baseService = matchingService ?? service;

        setCategoryDetails({
          ...baseService,
          subcategories: treeResult.data.subServices ?? [],
        });
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          if (signal.aborted) return;

          setCategoryDetails(service);
          setCategoryError(
            "Showing available service information. Some details could not be loaded."
          );
        }
      } finally {
        if (!signal.aborted) {
          setLoadingCategory(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    if (!activeService) {
      setCategoryDetails(null);
      return;
    }

    const controller = new AbortController();

    setCategoryDetails(activeService);
    setActiveSubService("");
    setExpandedIndex(0);
    setReadMoreKey("");

    void loadCategory(activeService, controller.signal);

    return () => controller.abort();
  }, [activeService, loadCategory]);

  const displayedService = categoryDetails ?? activeService;
  const subcategories = getSubcategories(displayedService);

  const selectedSubcategory =
    subcategories.find(
      (item) => getName(item) === activeSubService
    ) ?? subcategories[0];

  const selectedSubName = selectedSubcategory
    ? getName(selectedSubcategory)
    : "";

  const detailItems = selectedSubcategory
    ? getNestedItems(selectedSubcategory)
    : [];

  const accordionItems =
    detailItems.length > 0 ? detailItems : subcategories;

  const selectedSubcategoryIndex = Math.max(
    0,
    subcategories.findIndex(
      (item) => getName(item) === selectedSubName
    )
  );

  const selectService = (service: Service) => {
    if (service.id === activeServiceId) return;

    setActiveServiceId(service.id);
    setActiveSubService("");
    setExpandedIndex(0);
    setReadMoreKey("");
  };

  const selectSubcategory = (item: SubService) => {
    const name = getName(item);

    if (name === selectedSubName) return;

    setActiveSubService(name);
    setExpandedIndex(0);
    setReadMoreKey("");
  };

  const MainIcon =
    iconMap[displayedService?.icon ?? ""] ?? Sparkles;

  const introText =
    description ??
    `The main ${services.length || 6} services offered by Rita's Beauty World include expert hair care, rejuvenating skin care, flawless makeup, impeccable nail care, silky-smooth hair removal, and relaxing massage.`;

  const selectedSubDescription =
    (selectedSubcategory
      ? getDescription(selectedSubcategory)
      : "") ||
    `${selectedSubName} is one of the popular ${displayedService?.name.toLowerCase()} services offered by Rita's Beauty World. Select a treatment below to learn more about the available options.`;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#fffafa] px-4 py-14 font-sans sm:px-7 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1280px]">
        <header className="mx-auto max-w-4xl text-center">
          <h2
            id="services-heading"
            className="mx-auto max-w-[780px] text-3xl font-bold leading-[1.15] tracking-tight text-[#4d1130] sm:text-4xl lg:text-[44px]"
          >
            {heading}
          </h2>

          <div className="mx-auto mt-4 flex w-12 items-center justify-center gap-1">
            <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
          </div>

          <p className="mx-auto mt-6 max-w-[640px] text-sm leading-7 text-[#6f666a] sm:text-[15px]">
            {introText}
          </p>

          <p className="mx-auto mt-5 max-w-4xl text-xs leading-5 text-[#4f4448] sm:text-[13px]">
            The detailed services offered by our beauty parlour and salon
            mentioned in the below list.
          </p>
        </header>

        {loadingMain && services.length === 0 && (
          <p className="mt-12 text-center text-sm text-gray-500">
            Loading services...
          </p>
        )}

        {mainError && services.length === 0 && (
          <p className="mt-12 text-center text-sm text-red-700">
            {mainError}
          </p>
        )}

        {!loadingMain && !mainError && services.length === 0 && (
          <p className="mt-12 text-center text-sm text-gray-500">
            No services are available at the moment.
          </p>
        )}

        {services.length > 0 && (
          <div className="mt-10 grid grid-cols-1 items-start gap-5 md:grid-cols-[210px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-6">
            {/* Main service categories: sticky below the fixed mobile header */}
            <nav
              aria-label="Main service categories"
              className="sticky top-[80px] z-30 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start flex-row gap-3 overflow-x-auto bg-[#fffafa] px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:-mx-7 sm:w-[calc(100%+3.5rem)] sm:px-7 md:static md:z-auto md:mx-0 md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:p-0 md:shadow-none"
            >
              {services.map((service) => {
                const Icon = iconMap[service.icon ?? ""] ?? Sparkles;
                const isActive = activeServiceId === service.id;

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => selectService(service)}
                    aria-pressed={isActive}
                    className={`group relative flex min-h-[72px] w-[200px] shrink-0 items-center gap-3 rounded-2xl border px-3 py-3 text-left transition-all duration-200 md:w-full ${
                      isActive
                        ? "border-[#e48aa6] bg-white shadow-[0_4px_16px_rgba(165,46,83,0.14)]"
                        : "border-transparent bg-white shadow-[0_2px_10px_rgba(95,30,50,0.05)] hover:border-[#f0d6de]"
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-[#8f1f48] text-white"
                          : "bg-[#fff0f4] text-[#b45b77]"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.8} />
                    </span>

                    <span
                      className={`min-w-0 flex-1 text-[13px] font-semibold leading-5 ${
                        isActive
                          ? "text-[#5e1b36]"
                          : "text-[#4c4146]"
                      }`}
                    >
                      {service.name}
                    </span>

                    <ChevronRight
                      size={15}
                      className={`shrink-0 ${
                        isActive
                          ? "text-[#a52e53]"
                          : "text-[#bba9ae]"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <article className="min-w-0 rounded-2xl bg-white p-5 shadow-[0_6px_30px_rgba(65,20,40,0.06)] sm:p-7 lg:p-9">
              {displayedService && (
                <>
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f3] text-[#a94c64]">
                      <MainIcon size={22} strokeWidth={1.7} />
                    </span>

                    <div className="min-w-0">
                      <h3 className="text-2xl font-bold leading-tight text-[#7a2347] sm:text-[28px]">
                        {activeServiceNumber}.{" "}
                        {activeService?.name ?? displayedService.name}
                      </h3>
                      <span className="mt-2 block h-[3px] w-14 bg-[#a94c64]" />
                    </div>
                  </div>

                  <p className="mt-5 max-w-[640px] text-[13px] leading-[1.8] text-[#7a7276] sm:text-sm">
                    {displayedService.description ||
                      `Explore the ${displayedService.name.toLowerCase()} services offered by Rita's Beauty World. Select a treatment to learn more about the available options.`}
                  </p>

                  <p className="mt-3 max-w-[640px] text-[13px] font-semibold leading-6 text-[#2f2629] sm:text-sm">
                    The {subcategories.length} main types of{" "}
                    {displayedService.name.toLowerCase()} services that
                    Rita's Beauty World offers are mentioned below.
                  </p>

                  <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">
                    {/* Subcategories stick directly below the main category bar */}
                    <nav
                      aria-label="Service subcategories"
                      className="sticky top-[164px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
                    >
                      {loadingCategory && (
                        <p className="px-2 py-4 text-xs text-gray-500">
                          Loading subcategories...
                        </p>
                      )}

                      {!loadingCategory && subcategories.length === 0 && (
                        <p className="px-2 py-4 text-xs leading-5 text-gray-500">
                          No subcategories available.
                        </p>
                      )}

                      {!loadingCategory &&
                        subcategories.map((item, index) => {
                          const name = getName(item);
                          const isActive = selectedSubName === name;

                          return (
                            <button
                              key={`${name}-${index}`}
                              type="button"
                              onClick={() => selectSubcategory(item)}
                              aria-pressed={isActive}
                              className={`relative flex min-h-[52px] w-[150px] shrink-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-all duration-200 md:w-full ${
                                isActive
                                  ? "border-[#f3d3dc] bg-white shadow-[0_3px_12px_rgba(165,46,83,0.10)]"
                                  : "border-[#f6f1f2] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#f0d6de]"
                              }`}
                            >
                              {isActive && (
                                <span className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-[#9b1f4a]" />
                              )}

                              <span
                                className={`text-[11px] leading-[1.4] ${
                                  isActive
                                    ? "font-bold text-[#4a1a2c]"
                                    : "font-semibold text-[#5d5256]"
                                }`}
                              >
                                {index + 1}. {name}
                              </span>

                              <ChevronRight
                                size={13}
                                className="shrink-0 text-[#b9a5ab]"
                              />
                            </button>
                          );
                        })}
                    </nav>

                    <div className="min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6">
                      {subcategories.length > 0 && (
                        <>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xl font-bold text-[#4a1a2c] sm:text-2xl">
                              {selectedSubcategoryIndex + 1}.{" "}
                              {selectedSubName}
                            </h4>
                            <MainIcon
                              size={20}
                              strokeWidth={1.8}
                              className="text-[#a94c64]"
                            />
                          </div>

                          <span className="mt-2 block h-[2px] w-[170px] max-w-full bg-[#d98fa3]" />

                          <p className="mt-5 text-[12px] leading-[1.9] text-[#7a7276] sm:text-[13px]">
                            {selectedSubDescription}
                          </p>

                          <p className="mt-4 text-[12px] font-semibold leading-6 text-[#2f2629] sm:text-[13px]">
                            The {accordionItems.length}{" "}
                            {selectedSubName.toLowerCase()} services
                            offered by Rita's Beauty World are mentioned
                            below.
                          </p>
                        </>
                      )}

                      <div className="mt-5">
                        {loadingCategory && (
                          <p className="py-5 text-sm text-gray-500">
                            Loading treatment details...
                          </p>
                        )}

                        {categoryError && (
                          <p className="mb-3 text-xs text-[#98717b]">
                            {categoryError}
                          </p>
                        )}

                        {!loadingCategory && accordionItems.length === 0 && (
                          <p className="rounded-lg border border-[#f1e6e9] p-4 text-sm leading-6 text-[#77686c]">
                            Detailed treatment information is not available
                            yet.
                          </p>
                        )}

                        {!loadingCategory &&
                          accordionItems.map((item, index) => {
                            const name = getName(item);
                            const key = `${selectedSubName}-${name}-${index}`;
                            const isExpanded = expandedIndex === index;
                            const isReadMore = readMoreKey === key;
                            const nestedItems = getNestedItems(item);

                            const itemDescription =
                              getDescription(item) ||
                              (nestedItems.length > 0
                                ? `Explore ${name.toLowerCase()} as part of our ${displayedService.name.toLowerCase()} treatments.`
                                : `${name} is one of the treatments available in our ${displayedService.name.toLowerCase()} category. Contact Rita's Beauty World for details about the treatment and its suitability for your needs.`);

                            const canReadMore =
                              itemDescription.length > 150 ||
                              nestedItems.length > 0;

                            return (
                              <section
                                key={key}
                                className={`mb-3 overflow-hidden rounded-xl border transition-colors ${
                                  isExpanded
                                    ? "border-[#f3cdd8] bg-[#fffafb] shadow-[0_3px_12px_rgba(165,46,83,0.07)]"
                                    : "border-[#f3eeee] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#ead5db]"
                                }`}
                              >
                                <button
                                  type="button"
                                  aria-expanded={isExpanded}
                                  onClick={() => {
                                    setExpandedIndex((current) =>
                                      current === index ? -1 : index
                                    );
                                    setReadMoreKey("");
                                  }}
                                  className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left sm:px-5"
                                >
                                  <span
                                    className={`text-[12px] font-bold leading-5 sm:text-[13px] ${
                                      isExpanded
                                        ? "text-[#8f1f48]"
                                        : "text-[#3d3135]"
                                    }`}
                                  >
                                    {index + 1}. {name}
                                  </span>

                                  <span
                                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                                      isExpanded
                                        ? "border-[#b34a68] text-[#b34a68]"
                                        : "border-[#cbb8be] text-[#b9a3aa]"
                                    }`}
                                  >
                                    {isExpanded ? (
                                      <ChevronUp size={14} />
                                    ) : (
                                      <ChevronDown size={14} />
                                    )}
                                  </span>
                                </button>

                                {isExpanded && (
                                  <div className="px-4 pb-4 sm:px-5">
                                    <p
                                      className={`text-[12px] leading-6 text-[#74676b] sm:text-[13px] ${
                                        isReadMore ? "" : "line-clamp-3"
                                      }`}
                                    >
                                      {itemDescription}
                                    </p>

                                    {isReadMore &&
                                      nestedItems.length > 0 && (
                                        <ul className="mt-3 space-y-2">
                                          {nestedItems.map(
                                            (nested, nestedIndex) => (
                                              <li
                                                key={`${getName(nested)}-${nestedIndex}`}
                                                className="flex items-start gap-2 text-xs leading-5 text-[#66585d]"
                                              >
                                                <CircleDot
                                                  size={13}
                                                  className="mt-1 shrink-0 text-[#b34a68]"
                                                />
                                                <span>
                                                  {getName(nested)}
                                                </span>
                                              </li>
                                            )
                                          )}
                                        </ul>
                                      )}

                                    {canReadMore && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setReadMoreKey((current) =>
                                            current === key ? "" : key
                                          )
                                        }
                                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#8f1f48] hover:underline"
                                      >
                                        {isReadMore
                                          ? "Read less"
                                          : "Read more"}
                                        {isReadMore ? (
                                          <ChevronUp size={12} />
                                        ) : (
                                          <ChevronDown size={12} />
                                        )}
                                      </button>
                                    )}
                                  </div>
                                )}
                              </section>
                            );
                          })}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
