
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  Flower2,
  Gem,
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
  description?: string;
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

type MassageContent = {
  description: string;
  services: string[];
  processDescription: string;
};

type ServiceDetailsSectionProps = {
  service: Service;
  hairCareReference?: string;
};

const serviceIcons: Record<string, typeof Gem> = {
  Gem,
  Heart,
  Scissors,
  Waves,
  Sparkles,
  Flower2,
};

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || ""
).replace(/\/+$/, "");

const cardClasses =
  "rounded-xl border border-[#f5eeee] bg-white shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:rounded-2xl";

const cardTitleClasses =
  "break-words text-xl font-bold text-[#4a1a2c]";

const bodyTextClasses =
  "text-base leading-7 text-black";

function hasDescription(
  subService: Pick<SubService, "description">
): subService is Pick<SubService, "description"> & {
  description: string;
} {
  return (
    typeof subService.description === "string" &&
    subService.description.trim().length > 0
  );
}

function isHairProcess(item: SubService): boolean {
  const name = item.name.trim().toLocaleLowerCase();
  return name === "process" || name.endsWith(" process");
}

const hairCareHeadings = new Set([
  "Haircut", "Round Haircut", "Straight Haircut", "U-Cut", "Deep U-Cut",
  "Front Cut", "Style Haircut", "Basic Children Haircut", "Hair Treatment",
  "Anti-Dandruff Hair Treatment", "Hair Fall Stop Hair Treatment", "L'Oréal Hair Spa",
  "Keratin Hair Spa", "Shea Hair Therapy", "SOS Hair Treatment",
  "Enjoy Mask Hair Treatment", "Premium Hair Treatment (SK Professional)",
  "Head Massage", "Normal Oil Head Massage", "Normal Oil Head Massage with Steam",
  "Olive Oil Head Massage", "Ayurvedic Oil Head Massage", "Hair Colouring",
  "Root Touch-Up", "Global Hair Colour", "Per Streak Highlight", "Global Highlight",
  "Hair Keratin Treatment", "Hair Straightening", "Hair Smoothening",
  "Hair Rebonding", "Hairdo",
]);

function HairCareReferenceContent({
  reference,
}: {
  reference: string;
}) {
  const headingPattern = [...hairCareHeadings]
    .map((heading) => heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  const withSeparatedHeadings = reference.trim().replace(
    new RegExp(`^(${headingPattern})\\s*\\n`, "gm"),
    "$1\n\n"
  );

  const blocks = withSeparatedHeadings
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .filter((block) => block !== "Hair Care");

  return (
    <div className="mt-10 space-y-6">
      {blocks.map((block, index) =>
        hairCareHeadings.has(block) ? (
          <h3
            key={`${block}-${index}`}
            className="text-xl font-bold text-[#4a1a2c] sm:text-2xl"
          >
            {block}
          </h3>
        ) : (
          <p
            key={`paragraph-${index}`}
            className="whitespace-pre-line break-words text-base leading-7 text-black"
          >
            {block}
          </p>
        )
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Nested sub-services                                                 */
/* ------------------------------------------------------------------ */

function NestedSubServices({
  services,
  depth = 0,
  combineHairProcessDescriptions = false,
}: {
  services: SubService[];
  depth?: number;
  combineHairProcessDescriptions?: boolean;
}) {
  if (!services.length) return null;

  return (
    <div className={depth === 0 ? "mt-4 space-y-4 sm:mt-6" : "mt-3 space-y-3"}>
      {services.map((item) => {
        const nestedServices = item.subServices ?? [];

        const processServices = combineHairProcessDescriptions
          ? nestedServices.filter(isHairProcess)
          : [];

        const visibleNestedServices = combineHairProcessDescriptions
          ? nestedServices.filter(
              (nestedService) => !isHairProcess(nestedService)
            )
          : nestedServices;

        return (
          <div
            key={item.id}
            className={
              depth === 0
                ? `${cardClasses} p-4 sm:p-6`
                : "rounded-xl border border-[#f3eeee] bg-white p-4 shadow-[0_1px_6px_rgba(65,20,40,0.04)] sm:p-5"
            }
          >
            <div className="min-w-0 flex-1">
              <h4 className={cardTitleClasses}>{item.name}</h4>

              {hasDescription(item) && (
                <p
                  className={`mt-3 whitespace-pre-line break-words ${bodyTextClasses}`}
                >
                  {item.description}
                </p>
              )}

              {processServices.map(
                (processService) =>
                  hasDescription(processService) && (
                    <p
                      key={processService.id}
                      className={`mt-3 whitespace-pre-line break-words ${bodyTextClasses}`}
                    >
                      {processService.description}
                    </p>
                  )
              )}

              {visibleNestedServices.length > 0 && (
                <NestedSubServices
                  services={visibleNestedServices}
                  depth={depth + 1}
                  combineHairProcessDescriptions={
                    combineHairProcessDescriptions
                  }
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main service details section                                        */
/* ------------------------------------------------------------------ */

export default function ServiceDetailsSection({
  service,
  hairCareReference,
}: ServiceDetailsSectionProps) {
  const isHairReferenceService =
    service.id === "hair" && Boolean(hairCareReference);

  const sourceItems = isHairReferenceService
    ? []
    : service.items ?? [];

  const isMakeupService = service.id === "makeup";
  const isMassageService = service.id === "massage";

  const items = isMakeupService ? [] : sourceItems;

  const [activeIndex, setActiveIndex] = useState(0);
  const [serviceTree, setServiceTree] = useState<SubService[] | null>(null);
  const [treeDescription, setTreeDescription] = useState<string | null>(null);
  const [massageContent, setMassageContent] =
    useState<MassageContent | null>(null);
  const [loading, setLoading] = useState(true);

  const requestInProgress = useRef(false);
  const requestedServiceId = useRef<string | null>(null);

  const Icon = serviceIcons[service.icon ?? ""] ?? Gem;
  const activeItem = items[activeIndex];

  const referenceTitle = hairCareReference?.trim().split(/\r?\n/, 1)[0];

  const serviceDescription =
    (isMakeupService || isMassageService) &&
    typeof treeDescription === "string" &&
    treeDescription.trim().length > 0
      ? treeDescription
      : service.description;

  const loadServiceTree = useCallback(async () => {
    if (
      requestInProgress.current ||
      requestedServiceId.current === service.id
    ) {
      return;
    }

    requestInProgress.current = true;
    requestedServiceId.current = service.id;

    setLoading(true);

    try {
      const endpoint = isMassageService
        ? `${API_BASE_URL}/api/massage/tree`
        : `${API_BASE_URL}/api/services/${encodeURIComponent(service.id)}/tree`;

      const response = await fetch(endpoint, {
        cache: "no-store",
      });

      const result: ServiceTreeResponse = await response.json();

      if (!response.ok || !result.success || !result.data) {
        throw new Error(
          result.message || "Unable to load sub-services."
        );
      }

      const subServices = result.data.subServices ?? [];

      setServiceTree(subServices);

      if (isMakeupService || isMassageService) {
        setTreeDescription(result.data.description);
      }

      if (isMassageService) {
        const massageServiceOrder = [
          "Basic Body Massage",
          "Olive Oil Massage",
          "Cream Body Massage",
          "Half Leg Massage",
          "Full Leg Massage",
          "Back Massage",
        ];

        const orderedServices = massageServiceOrder.filter((name) =>
          subServices.some(
            (item) => item.name.trim() === name
          )
        );

        const process = subServices.find(
          (item) => item.id === "massage-process"
        );

        setMassageContent({
          description: result.data.description,
          services: orderedServices,
          processDescription: process?.description ?? "",
        });
      }
    } catch (err) {
      console.error("Failed to load service hierarchy:", err);

      setServiceTree([]);

      if (isMassageService) {
        setMassageContent(null);
      }

      requestedServiceId.current = null;
    } finally {
      requestInProgress.current = false;
      setLoading(false);
    }
  }, [service.id, isMakeupService, isMassageService]);

  // Reset when the parent service changes.
  useEffect(() => {
    setActiveIndex(0);
    setServiceTree(null);
    setTreeDescription(null);
    setMassageContent(null);

    requestInProgress.current = false;
    requestedServiceId.current = null;
  }, [service.id]);

  // Automatically load the hierarchy for the selected service.
  useEffect(() => {
    if (sourceItems.length > 0 || isMassageService) {
      void loadServiceTree();
    } else {
      setLoading(false);
    }
  }, [
    loadServiceTree,
    sourceItems.length,
    isMassageService,
  ]);

  function selectItem(index: number) {
    setActiveIndex(index);

    if (serviceTree === null) {
      void loadServiceTree();
    }
  }

  // Match by name first, then by index as a fallback.
  const activeSubService =
    serviceTree?.find(
      (subService) =>
        subService.name.trim().toLowerCase() ===
        activeItem?.trim().toLowerCase()
    ) ?? serviceTree?.[activeIndex];

  return (
    <section
      id="service-details"
      aria-labelledby="service-details-heading"
      className="scroll-mt-24 bg-[#fffafa] px-4 pb-14 pt-12 font-sans text-black sm:px-7 sm:pb-16 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-16"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Main Heading */}
        <header className="mx-auto max-w-4xl text-center">
          <h2
            id="service-details-heading"
            className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
          >
            {isHairReferenceService ? referenceTitle : service.title}
          </h2>

          <div className="mx-auto mt-4 flex w-12 items-center justify-center gap-1">
            <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
          </div>

          <p
            className={`mx-auto mt-6 max-w-[640px] text-base leading-7 text-black ${
              isMakeupService || isMassageService
                ? "whitespace-pre-line"
                : ""
            }`}
          >
            {serviceDescription}
          </p>

          {!isMakeupService &&
            !isMassageService &&
            !isHairReferenceService && (
              <p className="mx-auto mt-5 max-w-4xl text-base leading-7 text-black">
                The {items.length} main types of{" "}
                {service.name.toLowerCase()} services offered by Rita&apos;s
                Beauty World are mentioned below.
              </p>
            )}
        </header>

        {/* Service Content */}
        {isMassageService ? (
          <div className="mx-auto mt-10 max-w-4xl">
            {loading ? (
              <p className={bodyTextClasses}>
                Loading massage details...
              </p>
            ) : massageContent ? (
              <div className="space-y-7">
                {/* Six Massage Services */}
                <div className={`${cardClasses} p-5 sm:p-7`}>
                  <p className={bodyTextClasses}>
                    The 6 main types of massage services offered by Ritas
                    beauty parlour are mentioned below.
                  </p>

                  <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
                    {massageContent.services.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ol>
                </div>

                {/* Massage Process */}
                {massageContent.processDescription && (
                  <div className={`${cardClasses} p-5 sm:p-7`}>
                    <p className={bodyTextClasses}>
                      {massageContent.processDescription}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className={`${cardClasses} p-5 ${bodyTextClasses}`}>
                Massage details are currently unavailable.
              </p>
            )}
          </div>
        ) : isHairReferenceService ? (
          <HairCareReferenceContent reference={hairCareReference!} />
        ) : !isMakeupService ? (
          <div className="mt-10">
            {items.length > 0 ? (
              <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">
                {/* Subcategory Navigation */}
                <nav
                  aria-label={`${service.title} sub-services`}
                  className="sticky top-[80px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-[#fffafa] px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
                >
                  {items.map((item, index) => {
                    const isActive = activeIndex === index;

                    return (
                      <button
                        key={`${service.id}-${item}`}
                        type="button"
                        onClick={() => selectItem(index)}
                        aria-pressed={isActive}
                        className={`relative flex min-h-[52px] w-[150px] shrink-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-base transition-all duration-200 md:w-full ${
                          isActive
                            ? "border-[#f3d3dc] bg-white shadow-[0_3px_12px_rgba(165,46,83,0.10)]"
                            : "border-[#f6f1f2] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#f0d6de]"
                        }`}
                      >
                        {isActive && (
                          <span className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-[#9b1f4a]" />
                        )}

                        <span
                          className={`text-base leading-snug ${
                            isActive
                              ? "font-bold text-[#4a1a2c]"
                              : "font-semibold text-[#5d5256]"
                          }`}
                        >
                          {index + 1}. {item}
                        </span>

                        <ChevronRight
                          size={18}
                          className="shrink-0 text-[#b9a5ab]"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </nav>

                {/* Selected Service Details */}
                <div
                  className="min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f3] text-[#a94c64] sm:h-14 sm:w-14">
                      <Icon
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>

                    <div className="min-w-0">
                      <h3 className="break-words text-[22px] font-bold leading-tight text-[#4a1a2c] sm:text-2xl">
                        {activeItem}
                      </h3>
                      <span className="mt-2 block h-[3px] w-14 bg-[#a94c64]" />
                    </div>
                  </div>

                  {loading && (
                    <p
                      role="status"
                      className={`mt-5 ${bodyTextClasses}`}
                    >
                      Loading sub-service details...
                    </p>
                  )}

                  {!loading && serviceTree !== null && (
                    <>
                      {activeSubService ? (
                        <>
                          {hasDescription(activeSubService) && (
                            <p
                              className={`mt-5 whitespace-pre-line break-words ${bodyTextClasses}`}
                            >
                              {activeSubService.description}
                            </p>
                          )}

                          {activeSubService.subServices?.length > 0 ? (
                            <div className="mt-6 sm:mt-8">
                              <h4 className="text-xl font-bold text-[#4a1a2c]">
                                Explore {activeItem}
                              </h4>

                              <span className="mt-2 block h-[2px] w-[170px] max-w-full bg-[#d98fa3]" />

                              <NestedSubServices
                                services={activeSubService.subServices}
                                combineHairProcessDescriptions={
                                  service.id === "hair"
                                }
                              />
                            </div>
                          ) : (
                            <p
                              className={`mt-5 rounded-lg border border-[#f1e6e9] bg-[#fffafb] p-4 ${bodyTextClasses}`}
                            >
                              There are no further sub-services in this
                              category yet.
                            </p>
                          )}
                        </>
                      ) : (
                        <p
                          className={`mt-5 rounded-lg border border-[#f1e6e9] bg-[#fffafb] p-4 ${bodyTextClasses}`}
                        >
                          Detailed treatment information is not available yet.
                        </p>
                      )}

                      {serviceTree.length === 0 && (
                        <p
                          className={`mt-5 rounded-lg border border-[#f1e6e9] bg-[#fffafb] p-4 ${bodyTextClasses}`}
                        >
                          No sub-services have been added to this category yet.
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            ) : (
              <p className={`${cardClasses} p-4 sm:p-6 ${bodyTextClasses}`}>
                Sub-services are not available for this service yet.
              </p>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
