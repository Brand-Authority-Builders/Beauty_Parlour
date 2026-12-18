
// "use client";

// import { useCallback, useEffect, useRef, useState } from "react";
// import {
//   ChevronRight,
//   ChevronDown,
//   ChevronUp,
//   CircleDot,
//   Flower2,
//   Gem,
//   Heart,
//   Scissors,
//   Sparkles,
//   Waves,
// } from "lucide-react";

// type Service = {
//   id: string;
//   name: string;
//   title: string;
//   description: string;
//   icon?: string;
//   items: string[];
//   image?: string;
//   alt?: string;
// };

// type SubService = {
//   id: string;
//   name: string;
//   description?: string;
//   subServices: SubService[];
// };

// type ServiceTreeResponse = {
//   success: boolean;
//   data?: {
//     id: string;
//     name: string;
//     title: string;
//     description: string;
//     subServices: SubService[];
//   };
//   message?: string;
// };

// type MassageContent = {
//   description: string;
//   services: string[];
//   processDescription: string;
// };

// type ServiceDetailsSectionProps = {
//   service: Service;
//   hairCareReference?: string;
// };

// const serviceIcons: Record<string, typeof Gem> = {
//   Gem,
//   Heart,
//   Scissors,
//   Waves,
//   Sparkles,
//   Flower2,
// };

// const API_BASE_URL = (
//   process.env.NEXT_PUBLIC_API_URL || ""
// ).replace(/\/+$/, "");

// const cardClasses =
//   "rounded-xl border border-[#f5eeee] bg-white shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:rounded-2xl";

// const bodyTextClasses =
//   "text-base leading-[1.8] text-black";

// function hasDescription(
//   subService: Pick<SubService, "description">
// ): subService is Pick<SubService, "description"> & {
//   description: string;
// } {
//   return (
//     typeof subService.description === "string" &&
//     subService.description.trim().length > 0
//   );
// }

// function getDescription(item: SubService): string {
//   return hasDescription(item) ? item.description : "";
// }

// function getNestedItems(item: SubService): SubService[] {
//   return item.subServices ?? [];
// }

// function normalizeDescriptionNewlines(description: string): string {
//   return description.replace(/\\r\\n|\\n|\\r/g, "\n");
// }

// function DescriptionParagraphs({ description }: { description: string }) {
//   const paragraphs = normalizeDescriptionNewlines(description)
//     .split(/\r?\n\s*\r?\n/)
//     .map((paragraph) => paragraph.trim())
//     .filter(Boolean);

//   return (
//     <>
//       {paragraphs.map((paragraph, index) => (
//         <p
//           key={`${paragraph.slice(0, 40)}-${index}`}
//           className={`text-base leading-[1.8] text-black ${
//             index === 0 ? "" : "mt-4"
//           }`}
//         >
//           {paragraph}
//         </p>
//       ))}
//     </>
//   );
// }

// function hasMultipleDescriptionParagraphs(item: SubService): boolean {
//   return (
//     normalizeDescriptionNewlines(getDescription(item))
//       .split(/\r?\n\s*\r?\n/)
//       .map((paragraph) => paragraph.trim())
//       .filter(Boolean).length > 1
//   );
// }

// function hasMeaningfulNestedContent(item: SubService): boolean {
//   return Boolean(getDescription(item)) || getNestedItems(item).some(hasMeaningfulNestedContent);
// }

// function normalizeDisplayName(item: SubService): string {
//   return item.name.trim().replace(/\s+/g, " ").toLocaleLowerCase();
// }

// function appendDescription(description: string, additionalDescription: string): string {
//   if (!additionalDescription || description.includes(additionalDescription)) {
//     return description;
//   }

//   return [description, additionalDescription].filter(Boolean).join("\n\n");
// }

// function deduplicateByName(
//   items: SubService[],
//   preserveDistinctRecords: (item: SubService) => boolean = () => false
// ): SubService[] {
//   const seenIds = new Set<string>();
//   const seenNames = new Set<string>();

//   return items.filter((item) => {
//     const name = normalizeDisplayName(item);

//     if (seenIds.has(item.id)) return false;
//     seenIds.add(item.id);
//     if (preserveDistinctRecords(item)) return true;
//     if (seenNames.has(name)) return false;
//     seenNames.add(name);
//     return true;
//   });
// }

// function isHairProcess(item: SubService): boolean {
//   const name = normalizeDisplayName(item);
//   return name === "process" || name.endsWith(" process");
// }

// function prepareRemovalCategory(category: SubService): SubService {
//   const children = getNestedItems(category);
//   const process = children.find((child) => child.name === "Process");

//   return {
//     ...category,
//     description: appendDescription(
//       getDescription(category),
//       process ? getDescription(process) : ""
//     ),
//     subServices: deduplicateByName(
//       children.filter((child) => child.name !== "Process")
//     ),
//   };
// }

// function prepareSkinCategory(category: SubService): SubService {
//   const children = getNestedItems(category);
//   const process = children.find(isHairProcess);
//   const isFacial = normalizeDisplayName(category) === "facial";

//   return {
//     ...category,
//     description: appendDescription(
//       getDescription(category),
//       process ? getDescription(process) : ""
//     ),
//     subServices: deduplicateByName(
//       children.filter((child) => !isHairProcess(child)),
//       (child) =>
//         isFacial && normalizeDisplayName(child) === "anti-aging facial"
//     ),
//   };
// }

// function prepareServiceTree(serviceId: string, subServices: SubService[]): SubService[] {
//   if (serviceId === "removal") {
//     return subServices.map(prepareRemovalCategory);
//   }

//   if (serviceId === "skin") {
//     return deduplicateByName(subServices).map(prepareSkinCategory);
//   }

//   return subServices;
// }

// const hairCareHeadings = new Set([
//   "Haircut", "Round Haircut", "Straight Haircut", "U-Cut", "Deep U-Cut",
//   "Front Cut", "Style Haircut", "Basic Children Haircut", "Hair Treatment",
//   "Anti-Dandruff Hair Treatment", "Hair Fall Stop Hair Treatment", "L'Oréal Hair Spa",
//   "Keratin Hair Spa", "Shea Hair Therapy", "SOS Hair Treatment",
//   "Enjoy Mask Hair Treatment", "Premium Hair Treatment (SK Professional)",
//   "Head Massage", "Normal Oil Head Massage", "Normal Oil Head Massage with Steam",
//   "Olive Oil Head Massage", "Ayurvedic Oil Head Massage", "Hair Colouring",
//   "Root Touch-Up", "Global Hair Colour", "Per Streak Highlight", "Global Highlight",
//   "Hair Keratin Treatment", "Hair Straightening", "Hair Smoothening",
//   "Hair Rebonding", "Hairdo",
// ]);

// function HairCareReferenceContent({
//   reference,
// }: {
//   reference: string;
// }) {
//   const headingPattern = [...hairCareHeadings]
//     .map((heading) => heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
//     .join("|");

//   const withSeparatedHeadings = reference.trim().replace(
//     new RegExp(`^(${headingPattern})\\s*\\n`, "gm"),
//     "$1\n\n"
//   );

//   const blocks = withSeparatedHeadings
//     .split(/\n\s*\n/)
//     .map((block) => block.trim())
//     .filter(Boolean)
//     .filter((block) => block !== "Hair Care");

//   const introBlocks: string[] = [];
//   const serviceCards: Array<{ heading: string; blocks: string[] }> = [];
//   let currentCard: { heading: string; blocks: string[] } | undefined;

//   blocks.forEach((block) => {
//     if (hairCareHeadings.has(block)) {
//       currentCard = { heading: block, blocks: [] };
//       serviceCards.push(currentCard);
//     } else if (currentCard) {
//       currentCard.blocks.push(block);
//     } else {
//       introBlocks.push(block);
//     }
//   });

//   return (
//     <div className="mt-6 min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6">
//       {introBlocks.length > 0 && (
//         <div className="max-w-[760px] space-y-4">
//           {introBlocks.map((block, index) => (
//             <p
//               key={`intro-${index}`}
//               className="whitespace-pre-line break-words text-base leading-[1.8] text-black"
//             >
//               {block}
//             </p>
//           ))}
//         </div>
//       )}

//       <ul className="mt-5 space-y-4">
//         {serviceCards.map((card) => (
//           <li
//             key={card.heading}
//             className="overflow-hidden rounded-xl border border-[#f3eeee] bg-white p-4 text-base leading-7 text-[#66585d] shadow-[0_1px_6px_rgba(65,20,40,0.04)] transition-colors hover:border-[#ead5db]"
//           >
//             <span className="flex items-start gap-2">
//               <CircleDot size={16} className="mt-1 shrink-0 text-[#b34a68]" />
//               <span className="font-bold text-black">{card.heading}</span>
//             </span>

//             {card.blocks.length > 0 && (
//               <div className="mt-2 space-y-4 text-black">
//                 {card.blocks.map((block, index) => (
//                   <p key={`${card.heading}-${index}`} className="whitespace-pre-line">
//                     {block}
//                   </p>
//                 ))}
//               </div>
//             )}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// function NestedSubserviceList({
//   items,
//   isHairService = false,
// }: {
//   items: SubService[];
//   isHairService?: boolean;
// }) {
//   const visibleItems = isHairService
//     ? items.filter((item) => !isHairProcess(item))
//     : items;

//   if (!visibleItems.length) return null;

//   return (
//     <ul className="mt-3 space-y-4">
//       {visibleItems.map((item, index) => {
//         const rawNestedItems = getNestedItems(item);
//         const processRecord = isHairService
//           ? rawNestedItems.find(isHairProcess)
//           : undefined;
//         const nestedItems = isHairService
//           ? rawNestedItems.filter((nestedItem) => nestedItem !== processRecord)
//           : rawNestedItems;
//         const itemDescription = isHairService
//           ? appendDescription(
//               getDescription(item),
//               processRecord ? getDescription(processRecord) : ""
//             )
//           : getDescription(item);
//         const processSteps = processRecord ? getNestedItems(processRecord) : [];

//         return (
//           <li
//             key={`${item.id}-${index}`}
//             className="overflow-hidden rounded-xl border border-[#f3eeee] bg-white p-4 text-base leading-7 text-[#66585d] shadow-[0_1px_6px_rgba(65,20,40,0.04)] transition-colors hover:border-[#ead5db]"
//           >
//             <span className="flex items-start gap-2">
//               <CircleDot size={16} className="mt-1 shrink-0 text-[#b34a68]" />
//               <span className="font-bold text-black">{item.name}</span>
//             </span>

//             {itemDescription && (
//               <div className="mt-2 text-black">
//                 {isHairService ? (
//                   <DescriptionParagraphs description={itemDescription} />
//                 ) : (
//                   <p>{itemDescription}</p>
//                 )}
//               </div>
//             )}

//             {isHairService && processSteps.length > 0 && (
//               <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
//                 {processSteps.map((step, stepIndex) => (
//                   <li key={`${step.id}-${stepIndex}`}>
//                     {step.name ? (
//                       <>
//                         <span className="font-semibold">{step.name}:</span>{" "}
//                         {getDescription(step)}
//                       </>
//                     ) : (
//                       getDescription(step)
//                     )}
//                   </li>
//                 ))}
//               </ol>
//             )}

//             <NestedSubserviceList items={nestedItems} isHairService={isHairService} />
//           </li>
//         );
//       })}
//     </ul>
//   );
// }

// function MakeupStaticContent() {
//   return (
//     <div className="mt-5 max-w-[760px] space-y-5 text-base leading-[1.8] text-black">
//       <p>
//         Makeup refers to substances and products that are applied to the face
//         and body to enhance, highlight, or alter a person&apos;s physical appearance.
//         Women who want to get their makeup done on the face, eyes, and lips for
//         different occasions visit Ritas Beauty World.
//       </p>

//       <section>
//         <h4 className="font-bold text-[#4a1a2c]">
//           What are the different types of occasions for which Ritas Beauty World offers makeup?
//         </h4>
//         <p className="mt-2">
//           Makeup artists at Ritas Beauty World provide makeup services mainly
//           for the below-mentioned occasions.
//         </p>
//         <ol className="mt-3 list-decimal space-y-1 pl-6">
//           <li>Daily Wear</li>
//           <li>Social Events</li>
//           <li>Pre-Wedding Events</li>
//           <li>The Wedding Day</li>
//         </ol>
//       </section>

//       <section>
//         <h4 className="font-bold text-[#4a1a2c]">
//           What are the different types of makeup that Ritas Beauty World offers?
//         </h4>
//         <p className="mt-2">
//           The main types of makeup that Ritas Beauty World offers are mentioned
//           in the list below.
//         </p>
//         <ol className="mt-3 list-decimal space-y-1 pl-6">
//           <li>Basic or natural makeup</li>
//           <li>Party makeup</li>
//           <li>Bridal makeup</li>
//           <li>Engagement makeup</li>
//           <li>Reception makeup</li>
//           <li>HD makeup</li>
//           <li>Airbrush makeup</li>
//         </ol>
//       </section>

//       <section>
//         <h4 className="font-bold text-[#4a1a2c]">
//           What is the process of makeup at Ritas Beauty World?
//         </h4>
//         <p className="mt-2">
//           The process of makeup at Ritas Beauty World involves the
//           below-mentioned steps.
//         </p>
//         <ol className="mt-3 list-decimal space-y-3 pl-6">
//           <li><strong>Step 1:</strong> The Ritas Beauty World owner, Rita Singh, who is a certified makeup artist, consults the customer herself to understand the occasion, outfit, preferred look, coverage, and any reference photographs.</li>
//           <li><strong>Step 2:</strong> Now, a makeup artist is assigned, and they do a skin assessment and consider the customer&apos;s skin type, sensitivity, dryness, oiliness, and visible concerns.</li>
//           <li><strong>Step 3:</strong> Then, the makeup artist cleanses and moisturises the skin appropriately before applying makeup.</li>
//           <li><strong>Step 4:</strong> After skin cleansing, the makeup artist proceeds to apply suitable base products and concealer to create the desired coverage.</li>
//           <li><strong>Step 5:</strong> At this step, the makeup artist applies eye makeup, brow products, blush, contour, highlighter, lip colour, etc., as chosen by the customer.</li>
//           <li><strong>Step 6:</strong> At last, Ritas Beauty World’s makeup artist blends products evenly and checks the makeup in suitable lighting. The artist also confirms with customers if they’re comfortable with the look or need any changes.</li>
//         </ol>
//       </section>
//     </div>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* Main service details section                                        */
// /* ------------------------------------------------------------------ */

// export default function ServiceDetailsSection({
//   service,
//   hairCareReference,
// }: ServiceDetailsSectionProps) {
//   const isHairReferenceService =
//     service.id === "hair" && Boolean(hairCareReference);

//   const sourceItems = isHairReferenceService
//     ? []
//     : service.items ?? [];

//   const isMakeupService = service.id === "makeup";
//   const isMassageService = service.id === "massage";

//   const items = isMakeupService ? [] : sourceItems;

//   const [activeIndex, setActiveIndex] = useState(0);
//   const [expandedIndex, setExpandedIndex] = useState(0);
//   const [readMoreKey, setReadMoreKey] = useState("");
//   const [serviceTree, setServiceTree] = useState<SubService[] | null>(null);
//   const [treeDescription, setTreeDescription] = useState<string | null>(null);
//   const [massageContent, setMassageContent] =
//     useState<MassageContent | null>(null);
//   const [loading, setLoading] = useState(true);

//   const requestInProgress = useRef(false);
//   const requestedServiceId = useRef<string | null>(null);

//   const Icon = serviceIcons[service.icon ?? ""] ?? Gem;
//   const displayItems = serviceTree?.map((subService) => subService.name) ?? items;
//   const activeItem = displayItems[activeIndex];

//   const referenceTitle = hairCareReference?.trim().split(/\r?\n/, 1)[0];

//   const serviceDescription =
//     typeof treeDescription === "string" &&
//     treeDescription.trim().length > 0
//       ? treeDescription
//       : service.description;

//   const loadServiceTree = useCallback(async () => {
//     if (
//       requestInProgress.current ||
//       requestedServiceId.current === service.id
//     ) {
//       return;
//     }

//     requestInProgress.current = true;
//     requestedServiceId.current = service.id;

//     setLoading(true);

//     try {
//       const endpoint = isMassageService
//         ? `${API_BASE_URL}/api/massage/tree`
//         : `${API_BASE_URL}/api/services/${encodeURIComponent(service.id)}/tree`;

//       const response = await fetch(endpoint, {
//         cache: "no-store",
//       });

//       const result: ServiceTreeResponse = await response.json();

//       if (!response.ok || !result.success || !result.data) {
//         throw new Error(
//           result.message || "Unable to load sub-services."
//         );
//       }

//       const subServices = result.data.subServices ?? [];

//       setServiceTree(prepareServiceTree(service.id, subServices));
//       setTreeDescription(result.data.description);

//       if (isMassageService) {
//         const massageServiceOrder = [
//           "Basic Body Massage",
//           "Olive Oil Massage",
//           "Cream Body Massage",
//           "Half Leg Massage",
//           "Full Leg Massage",
//           "Back Massage",
//         ];

//         const orderedServices = [...subServices]
//           .filter((item) => item.name.trim() !== "Massage Process")
//           .sort((first, second) => {
//             const firstIndex = massageServiceOrder.indexOf(first.name.trim());
//             const secondIndex = massageServiceOrder.indexOf(second.name.trim());

//             return (firstIndex === -1 ? Infinity : firstIndex) -
//               (secondIndex === -1 ? Infinity : secondIndex);
//           })
//           .map((item) => item.name);

//         const process = subServices.find(
//           (item) => item.name.trim() === "Massage Process"
//         );

//         setMassageContent({
//           description: result.data.description,
//           services: orderedServices,
//           processDescription: process?.description ?? "",
//         });
//       }
//     } catch (err) {
//       console.error("Failed to load service hierarchy:", err);

//       setServiceTree([]);

//       if (isMassageService) {
//         setMassageContent(null);
//       }

//       requestedServiceId.current = null;
//     } finally {
//       requestInProgress.current = false;
//       setLoading(false);
//     }
//   }, [service.id, isMassageService]);

//   // Reset when the parent service changes.
//   useEffect(() => {
//     setActiveIndex(0);
//     setExpandedIndex(0);
//     setReadMoreKey("");
//     setServiceTree(null);
//     setTreeDescription(null);
//     setMassageContent(null);

//     requestInProgress.current = false;
//     requestedServiceId.current = null;
//   }, [service.id]);

//   // Automatically load the hierarchy for the selected service.
//   useEffect(() => {
//     if (!isHairReferenceService) {
//       void loadServiceTree();
//     } else {
//       setLoading(false);
//     }
//   }, [loadServiceTree, isHairReferenceService]);

//   function selectItem(index: number) {
//     setActiveIndex(index);
//     setExpandedIndex(0);
//     setReadMoreKey("");

//     if (serviceTree === null) {
//       void loadServiceTree();
//     }
//   }

//   // Match by name first, then by index as a fallback.
//   const activeSubService =
//     serviceTree?.find(
//       (subService) =>
//         subService.name.trim().toLowerCase() ===
//         activeItem?.trim().toLowerCase()
//     ) ?? serviceTree?.[activeIndex];

//   return (
//     <section
//       id="service-details"
//       aria-labelledby="service-details-heading"
//       className="scroll-mt-24 bg-[#fffafa] px-4 pb-8 pt-12 font-sans text-black sm:px-7 sm:pb-10 sm:pt-16 lg:px-10 lg:pb-12"
//     >
//       <div className="mx-auto max-w-[1280px]">
//         {/* Main Heading */}
//         <header className="mx-auto max-w-4xl text-center">
//           <h2
//             id="service-details-heading"
//             className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
//           >
//             {isHairReferenceService ? referenceTitle : service.title}
//           </h2>

//           <div className="mx-auto mt-3 flex w-12 items-center justify-center gap-1">
//             <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
//             <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
//           </div>

//           {!isMakeupService && (
//             <p
//               className={`mx-auto mt-4 max-w-[780px] text-base leading-7 text-black ${
//                 isMassageService ? "whitespace-pre-line" : ""
//               }`}
//             >
//               {serviceDescription}
//             </p>
//           )}

//           {!isMakeupService &&
//             !isMassageService &&
//             !isHairReferenceService && (
//               <p className="mx-auto mt-3 max-w-[780px] text-base leading-7 text-black">
//                 The {displayItems.length} main types of{" "}
//                 {service.name.toLowerCase()} services offered by Rita&apos;s
//                 Beauty World are mentioned below.
//               </p>
//             )}
//         </header>

//         {/* Service Content */}
//         {isMassageService ? (
//           <div className="mx-auto mt-6 max-w-[640px]">
//             {loading ? (
//               <p className={bodyTextClasses}>
//                 Loading massage details...
//               </p>
//             ) : massageContent ? (
//               <div className="space-y-5">
//                 {/* Six Massage Services */}
//                 <div>
//                   <p className="text-base font-semibold leading-7 text-[#2f2629]">
//                     The 6 main types of massage services offered by Ritas
//                     beauty parlour are mentioned below.
//                   </p>

//                   <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
//                     {massageContent.services.map((name) => (
//                       <li key={name}>{name}</li>
//                     ))}
//                   </ol>
//                 </div>

//                 {/* Massage Process */}
//                 {massageContent.processDescription && (
//                   <div>
//                     <p className={bodyTextClasses}>
//                       {massageContent.processDescription}
//                     </p>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <p className={`${cardClasses} p-5 ${bodyTextClasses}`}>
//                 Massage details are currently unavailable.
//               </p>
//             )}
//           </div>
//         ) : isHairReferenceService ? (
//           <HairCareReferenceContent reference={hairCareReference!} />
//         ) : !isMakeupService ? (
//           <div className="mt-6">
//             {displayItems.length > 0 ? (
//               <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">
//                 {/* Subcategory Navigation */}
//                 <nav
//                   aria-label={`${service.title} sub-services`}
//                   className="sticky top-[164px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
//                 >
//                   {displayItems.map((item, index) => {
//                     const isActive = activeIndex === index;

//                     return (
//                       <button
//                         key={`${service.id}-${item}`}
//                         type="button"
//                         onClick={() => selectItem(index)}
//                         aria-pressed={isActive}
//                         className={`relative flex min-h-[52px] w-[150px] shrink-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-base transition-all duration-200 md:w-full ${
//                           isActive
//                             ? "border-[#f3d3dc] bg-white shadow-[0_3px_12px_rgba(165,46,83,0.10)]"
//                             : "border-[#f6f1f2] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#f0d6de]"
//                         }`}
//                       >
//                         {isActive && (
//                           <span className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-[#9b1f4a]" />
//                         )}

//                         <span
//                           className={`text-base leading-snug ${
//                             isActive
//                               ? "font-bold text-[#4a1a2c]"
//                               : "font-semibold text-[#5d5256]"
//                           }`}
//                         >
//                           {index + 1}. {item}
//                         </span>

//                         <ChevronRight
//                           size={18}
//                           className="shrink-0 text-[#b9a5ab]"
//                           aria-hidden="true"
//                         />
//                       </button>
//                     );
//                   })}
//                 </nav>

//                 {/* Selected Service Details */}
//                 <div
//                   className="min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6"
//                   aria-live="polite"
//                 >
//                   <div className="flex items-center gap-2">
//                     <h4 className="text-xl font-bold text-[#4a1a2c]">
//                       {activeIndex + 1}. {activeItem}
//                     </h4>
//                     <Icon
//                       size={20}
//                       strokeWidth={1.8}
//                       className="text-[#a94c64]"
//                       aria-hidden="true"
//                     />
//                   </div>
//                   <span className="mt-2 block h-[2px] w-[170px] max-w-full bg-[#d98fa3]" />

//                   {loading && (
//                     <p
//                       role="status"
//                       className={`mt-5 ${bodyTextClasses}`}
//                     >
//                       Loading sub-service details...
//                     </p>
//                   )}

//                   {!loading && serviceTree !== null && (
//                     <>
//                       {activeSubService ? (
//                         (() => {
//                           const isNailCareService = service.id === "nails";
//                           const isSkinService = service.id === "skin";
//                           const isHairService = service.id === "hair";
//                           const rawDetailItems = getNestedItems(activeSubService);
//                           const hairProcessRecord = isHairService
//                             ? rawDetailItems.find(isHairProcess)
//                             : undefined;
//                           const detailItems = isHairService
//                             ? rawDetailItems.filter((item) => item !== hairProcessRecord)
//                             : rawDetailItems;
//                           const subDescription = isHairService
//                             ? appendDescription(
//                                 getDescription(activeSubService),
//                                 hairProcessRecord ? getDescription(hairProcessRecord) : ""
//                               )
//                             : getDescription(activeSubService);
//                           const hairProcessSteps = hairProcessRecord
//                             ? getNestedItems(hairProcessRecord)
//                             : [];
//                           const accordionItems = isHairService
//                             ? []
//                             : isSkinService
//                               ? detailItems.filter(
//                                   (item) =>
//                                     hasMultipleDescriptionParagraphs(item) ||
//                                     getNestedItems(item).length > 0
//                                 )
//                               : detailItems.filter(hasMeaningfulNestedContent);
//                           const pointerItems = isHairService
//                             ? []
//                             : detailItems.filter(
//                                 (item) =>
//                                   !accordionItems.includes(item) &&
//                                   item.name.trim().length > 0
//                               );

//                           return (
//                             <>
//                               {subDescription && (
//                                 <div className="mt-5">
//                                   {isNailCareService || isSkinService || isHairService ? (
//                                     <DescriptionParagraphs description={subDescription} />
//                                   ) : (
//                                     <p className="text-base leading-[1.8] text-black">
//                                       {subDescription}
//                                     </p>
//                                   )}
//                                 </div>
//                               )}

//                               {hairProcessSteps.length > 0 && (
//                                 <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-7 text-black">
//                                   {hairProcessSteps.map((step, index) => (
//                                     <li key={`${step.id}-${index}`}>
//                                       <span className="font-semibold">{step.name}:</span>{" "}
//                                       {getDescription(step)}
//                                     </li>
//                                   ))}
//                                 </ol>
//                               )}

//                               {isHairService && detailItems.length > 0 && (
//                                 <div className="mt-4">
//                                   <NestedSubserviceList items={detailItems} isHairService />
//                                 </div>
//                               )}

//                               {pointerItems.length > 0 && (
//                                 <div className="mt-4">
//                                   <p className="text-base font-semibold leading-7 text-[#2f2629]">
//                                     The {pointerItems.length} main types of {activeItem?.toLowerCase()} services
//                                     offered by Ritas Beauty Parlour are mentioned below.
//                                   </p>
//                                   <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
//                                     {pointerItems.map((item, index) => (
//                                       <li key={`${item.id}-${index}`}>
//                                         <span className="font-medium">{item.name}</span>
//                                       </li>
//                                     ))}
//                                   </ol>
//                                 </div>
//                               )}

//                               {accordionItems.length > 0 && (
//                                 <>
//                                   <p className="mt-4 text-base font-semibold leading-7 text-[#2f2629]">
//                                     The {accordionItems.length} {activeItem?.toLowerCase()} services
//                                     offered by Rita&apos;s Beauty World are mentioned below.
//                                   </p>
//                                   <div className="mt-5">
//                                     {accordionItems.map((item, index) => {
//                                       const key = `${activeItem}-${item.name}-${index}`;
//                                       const isExpanded = expandedIndex === index;
//                                       const isReadMore = readMoreKey === key;
//                                       const nestedItems = getNestedItems(item);
//                                       const itemDescription = getDescription(item);
//                                       const canReadMore =
//                                         index === 0 &&
//                                         (itemDescription.length > 150 || nestedItems.length > 0);
//                                       const shouldTruncate = index === 0 && !isReadMore;

//                                       return (
//                                         <section
//                                           key={key}
//                                           className={`mb-3 overflow-hidden rounded-xl border transition-colors ${
//                                             isExpanded
//                                               ? "border-[#f3cdd8] bg-[#fffafb] shadow-[0_3px_12px_rgba(165,46,83,0.07)]"
//                                               : "border-[#f3eeee] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#ead5db]"
//                                           }`}
//                                         >
//                                           <button
//                                             type="button"
//                                             aria-expanded={isExpanded}
//                                             onClick={() => {
//                                               setExpandedIndex((current) =>
//                                                 current === index ? -1 : index
//                                               );
//                                               setReadMoreKey("");
//                                             }}
//                                             className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-base sm:px-5"
//                                           >
//                                             <span className={`text-base font-bold leading-6 ${isExpanded ? "text-[#8f1f48]" : "text-[#3d3135]"}`}>
//                                               {index + 1}. {item.name}
//                                             </span>
//                                             <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${isExpanded ? "border-[#b34a68] text-[#b34a68]" : "border-[#cbb8be] text-[#b9a3aa]"}`}>
//                                               {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//                                             </span>
//                                           </button>
//                                           <div hidden={!isExpanded} className="px-4 pb-4 sm:px-5">
//                                             {itemDescription && (isNailCareService || isSkinService ? (
//                                               <DescriptionParagraphs description={itemDescription} />
//                                             ) : (
//                                               <p className={`text-base leading-7 text-black ${shouldTruncate ? "line-clamp-3" : ""}`}>
//                                                 {itemDescription}
//                                               </p>
//                                             ))}
//                                             {nestedItems.length > 0 && isReadMore && (
//                                               <NestedSubserviceList items={nestedItems} isHairService={isHairService} />
//                                             )}
//                                             {canReadMore && (
//                                               <button
//                                                 type="button"
//                                                 onClick={() => setReadMoreKey((current) => current === key ? "" : key)}
//                                                 className="mt-2 inline-flex items-center gap-1 text-base font-bold text-[#8f1f48] hover:underline"
//                                               >
//                                                 {isReadMore ? "Read less" : "Read more"}
//                                                 {isReadMore ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//                                               </button>
//                                             )}
//                                           </div>
//                                         </section>
//                                       );
//                                     })}
//                                   </div>
//                                 </>
//                               )}
//                             </>
//                           );
//                         })()
//                       ) : (
//                         <p
//                           className={`mt-5 rounded-lg border border-[#f1e6e9] bg-[#fffafb] p-4 ${bodyTextClasses}`}
//                         >
//                           Detailed treatment information is not available yet.
//                         </p>
//                       )}

//                       {serviceTree.length === 0 && (
//                         <p
//                           className={`mt-5 rounded-lg border border-[#f1e6e9] bg-[#fffafb] p-4 ${bodyTextClasses}`}
//                         >
//                           No sub-services have been added to this category yet.
//                         </p>
//                       )}
//                     </>
//                   )}
//                 </div>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">
//                 <nav
//                   aria-label={`${service.title} sub-services`}
//                   className="sticky top-[164px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
//                 >
//                   <p className="px-2 py-4 text-base leading-6 text-gray-500">
//                     No subcategories available.
//                   </p>
//                 </nav>
//                 <div className="min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6">
//                   <p className="rounded-lg border border-[#f1e6e9] p-4 text-base leading-7 text-[#77686c]">
//                     Detailed treatment information is not available yet.
//                   </p>
//                 </div>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div className="mx-auto mt-6 max-w-[760px]">
//             <MakeupStaticContent />
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }









"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CircleDot,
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

const bodyTextClasses =
  "text-base leading-[1.8] text-black";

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

function getDescription(item: SubService): string {
  return hasDescription(item) ? item.description : "";
}

function getNestedItems(item: SubService): SubService[] {
  return item.subServices ?? [];
}

function normalizeDescriptionNewlines(description: string): string {
  return description.replace(/\\r\\n|\\n|\\r/g, "\n");
}

function DescriptionParagraphs({ description }: { description: string }) {
  const paragraphs = normalizeDescriptionNewlines(description)
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p
          key={`${paragraph.slice(0, 40)}-${index}`}
          className={`text-base leading-[1.8] text-black ${
            index === 0 ? "" : "mt-4"
          }`}
        >
          {paragraph}
        </p>
      ))}
    </>
  );
}

function hasMultipleDescriptionParagraphs(item: SubService): boolean {
  return (
    normalizeDescriptionNewlines(getDescription(item))
      .split(/\r?\n\s*\r?\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean).length > 1
  );
}

function hasMeaningfulNestedContent(item: SubService): boolean {
  return Boolean(getDescription(item)) || getNestedItems(item).some(hasMeaningfulNestedContent);
}

function normalizeDisplayName(item: SubService): string {
  return item.name.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function appendDescription(description: string, additionalDescription: string): string {
  if (!additionalDescription || description.includes(additionalDescription)) {
    return description;
  }

  return [description, additionalDescription].filter(Boolean).join("\n\n");
}

function deduplicateByName(
  items: SubService[],
  preserveDistinctRecords: (item: SubService) => boolean = () => false
): SubService[] {
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();

  return items.filter((item) => {
    const name = normalizeDisplayName(item);

    if (seenIds.has(item.id)) return false;
    seenIds.add(item.id);
    if (preserveDistinctRecords(item)) return true;
    if (seenNames.has(name)) return false;
    seenNames.add(name);
    return true;
  });
}

function isHairProcess(item: SubService): boolean {
  const name = normalizeDisplayName(item);
  return name === "process" || name.endsWith(" process");
}

function prepareRemovalCategory(category: SubService): SubService {
  const children = getNestedItems(category);
  const process = children.find((child) => child.name === "Process");

  return {
    ...category,
    description: appendDescription(
      getDescription(category),
      process ? getDescription(process) : ""
    ),
    subServices: deduplicateByName(
      children.filter((child) => child.name !== "Process")
    ),
  };
}

function prepareSkinCategory(category: SubService): SubService {
  const children = getNestedItems(category);
  const process = children.find(isHairProcess);
  const isFacial = normalizeDisplayName(category) === "facial";

  return {
    ...category,
    description: appendDescription(
      getDescription(category),
      process ? getDescription(process) : ""
    ),
    subServices: deduplicateByName(
      children.filter((child) => !isHairProcess(child)),
      (child) =>
        isFacial && normalizeDisplayName(child) === "anti-aging facial"
    ),
  };
}

function prepareServiceTree(serviceId: string, subServices: SubService[]): SubService[] {
  if (serviceId === "removal") {
    return subServices.map(prepareRemovalCategory);
  }

  if (serviceId === "skin") {
    return deduplicateByName(subServices).map(prepareSkinCategory);
  }

  return subServices;
}

function NestedSubserviceList({
  items,
  isHairService = false,
}: {
  items: SubService[];
  isHairService?: boolean;
}) {
  const visibleItems = isHairService
    ? items.filter((item) => !isHairProcess(item))
    : items;

  if (!visibleItems.length) return null;

  return (
    <ul className="mt-3 space-y-4">
      {visibleItems.map((item, index) => {
        const rawNestedItems = getNestedItems(item);
        const processRecord = isHairService
          ? rawNestedItems.find(isHairProcess)
          : undefined;
        const nestedItems = isHairService
          ? rawNestedItems.filter((nestedItem) => nestedItem !== processRecord)
          : rawNestedItems;
        const itemDescription = isHairService
          ? appendDescription(
              getDescription(item),
              processRecord ? getDescription(processRecord) : ""
            )
          : getDescription(item);
        const processSteps = processRecord ? getNestedItems(processRecord) : [];

        return (
          <li
            key={`${item.id}-${index}`}
            className="overflow-hidden rounded-xl border border-[#f3eeee] bg-white p-4 text-base leading-7 text-[#66585d] shadow-[0_1px_6px_rgba(65,20,40,0.04)] transition-colors hover:border-[#ead5db]"
          >
            <span className="flex items-start gap-2">
              <CircleDot size={16} className="mt-1 shrink-0 text-[#b34a68]" />
              <span className="font-bold text-black">{item.name}</span>
            </span>

            {itemDescription && (
              <div className="mt-2 text-black">
                {isHairService ? (
                  <DescriptionParagraphs description={itemDescription} />
                ) : (
                  <p>{itemDescription}</p>
                )}
              </div>
            )}

            {isHairService && processSteps.length > 0 && (
              <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
                {processSteps.map((step, stepIndex) => (
                  <li key={`${step.id}-${stepIndex}`}>
                    {step.name ? (
                      <>
                        <span className="font-semibold">{step.name}:</span>{" "}
                        {getDescription(step)}
                      </>
                    ) : (
                      getDescription(step)
                    )}
                  </li>
                ))}
              </ol>
            )}

            <NestedSubserviceList items={nestedItems} isHairService={isHairService} />
          </li>
        );
      })}
    </ul>
  );
}

function MakeupStaticContent() {
  return (
    <div className="mt-5 max-w-[760px] space-y-5 text-base leading-[1.8] text-black">
      <p>
        Makeup refers to substances and products that are applied to the face
        and body to enhance, highlight, or alter a person&apos;s physical appearance.
        Women who want to get their makeup done on the face, eyes, and lips for
        different occasions visit Ritas Beauty World.
      </p>

      <section>
        <h4 className="font-bold text-[#4a1a2c]">
          What are the different types of occasions for which Ritas Beauty World offers makeup?
        </h4>
        <p className="mt-2">
          Makeup artists at Ritas Beauty World provide makeup services mainly
          for the below-mentioned occasions.
        </p>
        <ol className="mt-3 list-decimal space-y-1 pl-6">
          <li>Daily Wear</li>
          <li>Social Events</li>
          <li>Pre-Wedding Events</li>
          <li>The Wedding Day</li>
        </ol>
      </section>

      <section>
        <h4 className="font-bold text-[#4a1a2c]">
          What are the different types of makeup that Ritas Beauty World offers?
        </h4>
        <p className="mt-2">
          The main types of makeup that Ritas Beauty World offers are mentioned
          in the list below.
        </p>
        <ol className="mt-3 list-decimal space-y-1 pl-6">
          <li>Basic or natural makeup</li>
          <li>Party makeup</li>
          <li>Bridal makeup</li>
          <li>Engagement makeup</li>
          <li>Reception makeup</li>
          <li>HD makeup</li>
          <li>Airbrush makeup</li>
        </ol>
      </section>

      <section>
        <h4 className="font-bold text-[#4a1a2c]">
          What is the process of makeup at Ritas Beauty World?
        </h4>
        <p className="mt-2">
          The process of makeup at Ritas Beauty World involves the
          below-mentioned steps.
        </p>
        <ol className="mt-3 list-decimal space-y-3 pl-6">
          <li><strong>Step 1:</strong> The Ritas Beauty World owner, Rita Singh, who is a certified makeup artist, consults the customer herself to understand the occasion, outfit, preferred look, coverage, and any reference photographs.</li>
          <li><strong>Step 2:</strong> Now, a makeup artist is assigned, and they do a skin assessment and consider the customer&apos;s skin type, sensitivity, dryness, oiliness, and visible concerns.</li>
          <li><strong>Step 3:</strong> Then, the makeup artist cleanses and moisturises the skin appropriately before applying makeup.</li>
          <li><strong>Step 4:</strong> After skin cleansing, the makeup artist proceeds to apply suitable base products and concealer to create the desired coverage.</li>
          <li><strong>Step 5:</strong> At this step, the makeup artist applies eye makeup, brow products, blush, contour, highlighter, lip colour, etc., as chosen by the customer.</li>
          <li><strong>Step 6:</strong> At last, Ritas Beauty World’s makeup artist blends products evenly and checks the makeup in suitable lighting. The artist also confirms with customers if they’re comfortable with the look or need any changes.</li>
        </ol>
      </section>
    </div>
  );
}


/* ------------------------------------------------------------------ */
/* Main service details section                                        */
/* ------------------------------------------------------------------ */

export default function ServiceDetailsSection({
  service,
}: ServiceDetailsSectionProps) {
  const sourceItems = service.items ?? [];

  const isMakeupService = service.id === "makeup";
  const isMassageService = service.id === "massage";

  const items = isMakeupService ? [] : sourceItems;

  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [readMoreKey, setReadMoreKey] = useState("");
  const [serviceTree, setServiceTree] = useState<SubService[] | null>(null);
  const [treeDescription, setTreeDescription] = useState<string | null>(null);
  const [massageContent, setMassageContent] =
    useState<MassageContent | null>(null);
  const [loading, setLoading] = useState(true);

  const requestInProgress = useRef(false);
  const requestedServiceId = useRef<string | null>(null);

  const Icon = serviceIcons[service.icon ?? ""] ?? Gem;
  const displayItems = serviceTree?.map((subService) => subService.name) ?? items;
  const activeItem = displayItems[activeIndex];

  const massageDescription =
    "Massage is a form of manual therapy or mechanical technique that uses stretching and pressure on the body in a rhythmic flow to support wellness and relaxation. Rita’s Beauty World offers basic body massage, olive oil massage, cream body massage, half leg massage, full leg massage, and back massage.";

  const serviceDescription = isMassageService
    ? massageDescription
    : typeof treeDescription === "string" &&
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

      setServiceTree(prepareServiceTree(service.id, subServices));
      setTreeDescription(result.data.description);

      if (isMassageService) {
        setMassageContent({
          description: massageDescription,
          services: [
            "Basic Body Massage",
            "Olive Oil Massage",
            "Cream Body Massage",
            "Half Leg Massage",
            "Full Leg Massage",
            "Back Massage",
          ],
          processDescription:
            "The massage process at Rita’s Beauty World involves five main steps. First, massage therapists ask about the customer’s goals, pressure preference, areas of discomfort, and relevant health concerns. The customer is then taken to an appropriate, clean, and private area for the massage. The therapist discusses the pressure level, uses suitable movements and the agreed pressure for the selected massage, adjusts the pressure if requested, and continues the massage according to the customer’s comfort.",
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
  }, [service.id, isMassageService]);

  // Reset when the parent service changes.
  useEffect(() => {
    setActiveIndex(0);
    setExpandedIndex(0);
    setReadMoreKey("");
    setServiceTree(null);
    setTreeDescription(null);
    setMassageContent(null);

    requestInProgress.current = false;
    requestedServiceId.current = null;
  }, [service.id]);

  // Automatically load the hierarchy for the selected service.
  useEffect(() => {
    void loadServiceTree();
  }, [loadServiceTree]);

  function selectItem(index: number) {
    setActiveIndex(index);
    setExpandedIndex(0);
    setReadMoreKey("");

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
      className="scroll-mt-24 bg-[#fffafa] px-4 pb-8 pt-12 font-sans text-black sm:px-7 sm:pb-10 sm:pt-16 lg:px-10 lg:pb-12"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Main Heading */}
        <header className="mx-auto max-w-4xl text-center">
          <h2
            id="service-details-heading"
            className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
          >
            {service.title}
          </h2>

          <div className="mx-auto mt-3 flex w-12 items-center justify-center gap-1">
            <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
          </div>

          {!isMakeupService && (
            <p
              className={`mx-auto mt-4 max-w-[780px] text-base leading-7 text-black ${
                isMassageService ? "whitespace-pre-line" : ""
              }`}
            >
              {serviceDescription}
            </p>
          )}

          {!isMakeupService &&
            !isMassageService && (
              <p className="mx-auto mt-3 max-w-[780px] text-base leading-7 text-black">
                The {displayItems.length} main types of{" "}
                {service.name.toLowerCase()} services offered by Rita&apos;s
                Beauty World are mentioned below.
              </p>
            )}
        </header>

        {/* Service Content */}
        {isMassageService ? (
          <div className="mx-auto mt-6 max-w-[640px] space-y-5">
            <div>
              <p className="text-base font-semibold leading-7 text-[#2f2629]">
                The 6 main types of massage services offered by Ritas beauty
                parlour are mentioned below.
              </p>

              <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
                <li>Basic Body Massage</li>
                <li>Olive Oil Massage</li>
                <li>Cream Body Massage</li>
                <li>Half Leg Massage</li>
                <li>Full Leg Massage</li>
                <li>Back Massage</li>
              </ol>
            </div>

            <p className={bodyTextClasses}>
              The massage process at Rita’s Beauty World involves five main
              steps. First, massage therapists ask about the customer’s goals,
              pressure preference, areas of discomfort, and relevant health
              concerns. The customer is then taken to an appropriate, clean,
              and private area for the massage. The therapist discusses the
              pressure level, uses suitable movements and the agreed pressure
              for the selected massage, adjusts the pressure if requested, and
              continues the massage according to the customer’s comfort.
            </p>
          </div>
        ) : !isMakeupService ? (
          <div className="mt-6">
            {displayItems.length > 0 ? (
              <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">
                {/* Subcategory Navigation */}
                <nav
                  aria-label={`${service.title} sub-services`}
                  className="sticky top-[164px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
                >
                  {displayItems.map((item, index) => {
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
                  <div className="flex items-center gap-2">
                    <h4 className="text-xl font-bold text-[#4a1a2c]">
                      {activeIndex + 1}. {activeItem}
                    </h4>
                    <Icon
                      size={20}
                      strokeWidth={1.8}
                      className="text-[#a94c64]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-2 block h-[2px] w-[170px] max-w-full bg-[#d98fa3]" />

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
                        (() => {
                          const isNailCareService = service.id === "nails";
                          const isSkinService = service.id === "skin";
                          const isHairService = service.id === "hair";
                          const rawDetailItems = getNestedItems(activeSubService);
                          const hairProcessRecord = isHairService
                            ? rawDetailItems.find(isHairProcess)
                            : undefined;
                          const detailItems = isHairService
                            ? rawDetailItems.filter((item) => item !== hairProcessRecord)
                            : rawDetailItems;
                          const subDescription = isHairService
                            ? appendDescription(
                                getDescription(activeSubService),
                                hairProcessRecord ? getDescription(hairProcessRecord) : ""
                              )
                            : getDescription(activeSubService);
                          const hairProcessSteps = hairProcessRecord
                            ? getNestedItems(hairProcessRecord)
                            : [];
                          const accordionItems = isHairService
                            ? []
                            : isSkinService
                              ? detailItems.filter(
                                  (item) =>
                                    hasMultipleDescriptionParagraphs(item) ||
                                    getNestedItems(item).length > 0
                                )
                              : detailItems.filter(hasMeaningfulNestedContent);
                          const pointerItems = isHairService
                            ? []
                            : detailItems.filter(
                                (item) =>
                                  !accordionItems.includes(item) &&
                                  item.name.trim().length > 0
                              );

                          return (
                            <>
                              {subDescription && (
                                <div className="mt-5">
                                  {isNailCareService || isSkinService || isHairService ? (
                                    <DescriptionParagraphs description={subDescription} />
                                  ) : (
                                    <p className="text-base leading-[1.8] text-black">
                                      {subDescription}
                                    </p>
                                  )}
                                </div>
                              )}

                              {hairProcessSteps.length > 0 && (
                                <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-7 text-black">
                                  {hairProcessSteps.map((step, index) => (
                                    <li key={`${step.id}-${index}`}>
                                      <span className="font-semibold">{step.name}:</span>{" "}
                                      {getDescription(step)}
                                    </li>
                                  ))}
                                </ol>
                              )}

                              {isHairService && detailItems.length > 0 && (
                                <div className="mt-4">
                                  <NestedSubserviceList items={detailItems} isHairService />
                                </div>
                              )}

                              {pointerItems.length > 0 && (
                                <div className="mt-4">
                                  <p className="text-base font-semibold leading-7 text-[#2f2629]">
                                    The {pointerItems.length} main types of {activeItem?.toLowerCase()} services
                                    offered by Ritas Beauty Parlour are mentioned below.
                                  </p>
                                  <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
                                    {pointerItems.map((item, index) => (
                                      <li key={`${item.id}-${index}`}>
                                        <span className="font-medium">{item.name}</span>
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              )}

                              {accordionItems.length > 0 && (
                                <>
                                  <p className="mt-4 text-base font-semibold leading-7 text-[#2f2629]">
                                    The {accordionItems.length} {activeItem?.toLowerCase()} services
                                    offered by Rita&apos;s Beauty World are mentioned below.
                                  </p>
                                  <div className="mt-5">
                                    {accordionItems.map((item, index) => {
                                      const key = `${activeItem}-${item.name}-${index}`;
                                      const isExpanded = expandedIndex === index;
                                      const isReadMore = readMoreKey === key;
                                      const nestedItems = getNestedItems(item);
                                      const itemDescription = getDescription(item);
                                      const canReadMore =
                                        index === 0 &&
                                        (itemDescription.length > 150 || nestedItems.length > 0);
                                      const shouldTruncate = index === 0 && !isReadMore;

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
                                            className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-base sm:px-5"
                                          >
                                            <span className={`text-base font-bold leading-6 ${isExpanded ? "text-[#8f1f48]" : "text-[#3d3135]"}`}>
                                              {index + 1}. {item.name}
                                            </span>
                                            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${isExpanded ? "border-[#b34a68] text-[#b34a68]" : "border-[#cbb8be] text-[#b9a3aa]"}`}>
                                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                            </span>
                                          </button>
                                          <div hidden={!isExpanded} className="px-4 pb-4 sm:px-5">
                                            {itemDescription && (isNailCareService || isSkinService ? (
                                              <DescriptionParagraphs description={itemDescription} />
                                            ) : (
                                              <p className={`text-base leading-7 text-black ${shouldTruncate ? "line-clamp-3" : ""}`}>
                                                {itemDescription}
                                              </p>
                                            ))}
                                            {nestedItems.length > 0 && isReadMore && (
                                              <NestedSubserviceList items={nestedItems} isHairService={isHairService} />
                                            )}
                                            {canReadMore && (
                                              <button
                                                type="button"
                                                onClick={() => setReadMoreKey((current) => current === key ? "" : key)}
                                                className="mt-2 inline-flex items-center gap-1 text-base font-bold text-[#8f1f48] hover:underline"
                                              >
                                                {isReadMore ? "Read less" : "Read more"}
                                                {isReadMore ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                              </button>
                                            )}
                                          </div>
                                        </section>
                                      );
                                    })}
                                  </div>
                                </>
                              )}
                            </>
                          );
                        })()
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
              <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">
                <nav
                  aria-label={`${service.title} sub-services`}
                  className="sticky top-[164px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
                >
                  <p className="px-2 py-4 text-base leading-6 text-gray-500">
                    No subcategories available.
                  </p>
                </nav>
                <div className="min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6">
                  <p className="rounded-lg border border-[#f1e6e9] p-4 text-base leading-7 text-[#77686c]">
                    Detailed treatment information is not available yet.
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mx-auto mt-6 max-w-[760px]">
            <MakeupStaticContent />
          </div>
        )}
      </div>
    </section>
  );
}
