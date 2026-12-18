// "use client";

// import { useCallback, useEffect, useRef, useState } from "react";
// import {
//   ChevronRight,
//   ChevronUp,
//   ChevronDown,
//   Scissors,
//   Sparkles,
//   Heart,
//   Hand,
//   Flower2,
//   Gem,
//   Waves,
//   Droplet,
//   Droplets,
//   Brush,
//   CircleDot,
// } from "lucide-react";
// import type { Service, SubService } from "@/types/service";

// type ServicesSectionProps = {
//   services?: Service[];
//   heading?: string;
//   description?: string;
// };

// const iconMap: Record<string, typeof Scissors> = {
//   Scissors,
//   Sparkles,
//   Heart,
//   Hand,
//   Flower2,
//   Gem,
//   Waves,
//   Droplet,
//   Droplets,
//   Brush,
// };

// const API_BASE_URL = (
//   process.env.NEXT_PUBLIC_API_URL ||
//   "https://p377pdgqaa.execute-api.ap-southeast-2.amazonaws.com"
// ).replace(/\/+$/, "");

// type ServiceTreeResponse = {
//   success: boolean;
//   data?: {
//     id: string;
//     name: string;
//     title: string;
//     description?: string;
//     subServices?: SubService[];
//   };
//   message?: string;
// };

// const massageServiceOrder = [
//   "Basic Body Massage",
//   "Olive Oil Massage",
//   "Cream Body Massage",
//   "Half Leg Massage",
//   "Full Leg Massage",
//   "Back Massage",
// ];

// function getName(item: SubService): string {
//   if (typeof item === "string") return item;
//   return item.name || item.title || "Treatment";
// }

// function getDescription(item: SubService): string {
//   if (
//     typeof item === "string" ||
//     typeof item.description !== "string" ||
//     item.description.trim().length === 0
//   ) {
//     return "";
//   }

//   return item.description;
// }

// function getNestedItems(item: SubService): SubService[] {
//   if (typeof item === "string") return [];
//   return item.subServices ?? item.subservices ?? item.items ?? [];
// }

// function DescriptionParagraphs({ description }: { description: string }) {
//   const paragraphs = description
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

// function hasMeaningfulNestedContent(item: SubService): boolean {
//   if (getDescription(item)) return true;
//   return getNestedItems(item).some(hasMeaningfulNestedContent);
// }

// function getSubcategories(service?: Service): SubService[] {
//   if (!service) return [];

//   return (
//     service.subcategories ??
//     service.subServices ??
//     service.subservices ??
//     service.items ??
//     []
//   );
// }

// function sortMassageServices(items: SubService[]): SubService[] {
//   return [...items].sort((first, second) => {
//     const firstIndex = massageServiceOrder.indexOf(getName(first));
//     const secondIndex = massageServiceOrder.indexOf(getName(second));
//     return (firstIndex === -1 ? Infinity : firstIndex) -
//       (secondIndex === -1 ? Infinity : secondIndex);
//   });
// }

// function appendDescription(description: string, additionalDescription: string): string {
//   if (!additionalDescription || description.includes(additionalDescription)) {
//     return description;
//   }

//   return [description, additionalDescription].filter(Boolean).join("\n\n");
// }

// function normalizeDisplayName(item: SubService): string {
//   return getName(item).trim().replace(/\s+/g, " ").toLocaleLowerCase();
// }

// function deduplicateByName(
//   items: SubService[],
//   preserveDistinctRecords: (item: SubService) => boolean = () => false
// ): SubService[] {
//   const seenIds = new Set<string>();
//   const seenNames = new Set<string>();

//   return items.filter((item) => {
//     const id = typeof item === "string" ? undefined : item.id;
//     const name = normalizeDisplayName(item);

//     if (id && seenIds.has(id)) return false;
//     if (id) seenIds.add(id);
//     if (preserveDistinctRecords(item)) return true;
//     if (seenNames.has(name)) return false;
//     seenNames.add(name);
//     return true;
//   });
// }

// function prepareRemovalCategory(category: SubService): SubService {
//   if (typeof category === "string") return category;

//   const children = getNestedItems(category);
//   const process = children.find((child) => getName(child) === "Process");
//   const processDescription = process ? getDescription(process) : "";

//   return {
//     ...category,
//     description: appendDescription(getDescription(category), processDescription),
//     // The API currently contains legacy duplicate child records with distinct
//     // IDs but identical display names. Keep the first API record for each name.
//     subServices: deduplicateByName(
//       children.filter((child) => getName(child) !== "Process")
//     ),
//   };
// }

// function isSkinProcessRecord(item: SubService): boolean {
//   const name = normalizeDisplayName(item);
//   return name === "process" || name.endsWith(" process");
// }

// function prepareSkinCategory(category: SubService): SubService {
//   if (typeof category === "string") return category;

//   const children = getNestedItems(category);
//   const process = children.find(isSkinProcessRecord);
//   const processDescription = process ? getDescription(process) : "";
//   const isFacial = normalizeDisplayName(category) === "facial";

//   return {
//     ...category,
//     description: appendDescription(getDescription(category), processDescription),
//     subServices: deduplicateByName(
//       children.filter((child) => !isSkinProcessRecord(child)),
//       // These are explicitly retained when the API supplies distinct records.
//       (child) =>
//         isFacial && normalizeDisplayName(child) === "anti-aging facial"
//     ),
//   };
// }

// function getServiceFromTree(
//   service: Service,
//   tree: NonNullable<ServiceTreeResponse["data"]>
// ): Service {
//   const subcategories = tree.subServices ?? [];

//   if (service.id === "makeup") {
//     return {
//       ...service,
//       name: tree.name,
//       title: tree.title,
//       description: tree.description,
//       subcategories: [],
//     };
//   }

//   if (service.id === "removal") {
//     return {
//       ...service,
//       name: tree.name,
//       title: tree.title,
//       description: tree.description,
//       subcategories: subcategories.map(prepareRemovalCategory),
//     };
//   }

//   if (service.id === "skin") {
//     return {
//       ...service,
//       name: tree.name,
//       title: tree.title,
//       description: tree.description,
//       subcategories: deduplicateByName(subcategories).map(prepareSkinCategory),
//     };
//   }

//   if (service.id !== "massage") {
//     return {
//       ...service,
//       name: tree.name,
//       title: tree.title,
//       description: tree.description,
//       subcategories,
//     };
//   }

//   const massageProcess = subcategories.find(
//     (subService) => getName(subService) === "Massage Process"
//   );
//   const processDescription = massageProcess
//     ? getDescription(massageProcess)
//     : "";
//   const mainDescription = getDescription(tree);

//   return {
//     ...service,
//     name: tree.name,
//     title: tree.title,
//     description: mainDescription,
//     processDescription,
//     subcategories: sortMassageServices(
//       subcategories.filter((subService) => getName(subService) !== "Massage Process")
//     ),
//   };
// }

// function NestedSubserviceList({ items }: { items: SubService[] }) {
//   if (items.length === 0) return null;

//   return (
//     <ul className="mt-3 space-y-2">
//       {items.map((item, index) => {
//         const nestedItems = getNestedItems(item);

//         return (
//           <li
//             key={`${getName(item)}-${index}`}
//             className="text-base leading-7 text-[#66585d]"
//           >
//             <span className="flex items-start gap-2">
//               <CircleDot
//                 size={16}
//                 className="mt-1 shrink-0 text-[#b34a68]"
//               />
//               <span>{getName(item)}</span>
//             </span>
//             <NestedSubserviceList items={nestedItems} />
//           </li>
//         );
//       })}
//     </ul>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* Mobile scroll helper                                                */
// /* ------------------------------------------------------------------ */

// function scrollToElementTop(elementId: string) {
//   if (typeof window === "undefined" || window.innerWidth >= 768) return;

//   const element = document.getElementById(elementId);
//   if (!element) return;

//   const headerOffset = 80;

//   const top =
//     element.getBoundingClientRect().top +
//     window.scrollY -
//     headerOffset;

//   window.scrollTo({
//     top: Math.max(0, top),
//     behavior: "smooth",
//   });
// }

// /* ------------------------------------------------------------------ */
// /* One panel per service                                               */
// /* ------------------------------------------------------------------ */

// type ServicePanelProps = {
//   service: Service;
//   serviceNumber: number;
//   isActive: boolean;
//   isLoading: boolean;
//   error?: string;
//   onRetry: () => void;
// };

// function ServicePanel({
//   service,
//   serviceNumber,
//   isActive,
//   isLoading,
//   error,
//   onRetry,
// }: ServicePanelProps) {
//   const [activeSubService, setActiveSubService] = useState("");
//   const [expandedIndex, setExpandedIndex] = useState<number>(0);
//   const [readMoreKey, setReadMoreKey] = useState("");

//   useEffect(() => {
//     if (isActive) {
//       setActiveSubService("");
//       setExpandedIndex(0);
//       setReadMoreKey("");
//     }
//   }, [isActive]);

//   const subcategories = getSubcategories(service);

//   const selectedSubcategory =
//     subcategories.find((item) => getName(item) === activeSubService) ??
//     subcategories[0];

//   const selectedSubName = selectedSubcategory
//     ? getName(selectedSubcategory)
//     : "";
//   const isMakeupService = service.id === "makeup";
//   const isMassageService = service.id === "massage";
//   const isNailCareService = service.id === "nails";

//   const MainIcon = iconMap[service.icon ?? ""] ?? Sparkles;

//   const selectSubcategory = (item: SubService) => {
//     const name = getName(item);

//     if (name !== selectedSubName) {
//       setActiveSubService(name);
//       setExpandedIndex(0);
//       setReadMoreKey("");
//     }

//     scrollToElementTop(`service-${service.id}`);
//   };

//   return (
//     <article
//       id={`service-${service.id}`}
//       hidden={!isActive}
//       className="min-w-0 rounded-2xl bg-white p-5 shadow-[0_6px_30px_rgba(65,20,40,0.06)] sm:p-7 lg:p-9"
//     >
//       {/* Service Heading */}
//       <div className="flex items-start gap-4">
//         <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f3] text-[#a94c64]">
//           <MainIcon size={22} strokeWidth={1.7} />
//         </span>

//         <div className="min-w-0">
//           <h3 className="text-[22px] font-bold leading-tight text-[#7a2347] sm:text-2xl">
//             {serviceNumber}. {service.name}
//           </h3>
//           <span className="mt-2 block h-[3px] w-14 bg-[#a94c64]" />
//         </div>
//       </div>

//       {/* Service Description */}
//       {getDescription(service) && (
//         <p
//           className={`mt-5 max-w-[640px] text-base leading-[1.8] text-black ${
//             isMakeupService ? "whitespace-pre-line" : ""
//           }`}
//         >
//           {getDescription(service)}
//         </p>
//       )}

//       {isLoading ? (
//         <p role="status" className="mt-6 text-base leading-7 text-[#77686c]">
//           Loading {service.name.toLowerCase()} services...
//         </p>
//       ) : error ? (
//         <div role="alert" className="mt-6 text-base leading-7 text-[#9b1f4a]">
//           <p>
//             Unable to load {service.name.toLowerCase()} services. {error}
//           </p>
//           <button
//             type="button"
//             onClick={onRetry}
//             className="mt-2 inline-flex text-base font-bold text-[#8f1f48] hover:underline"
//           >
//             Try again
//           </button>
//         </div>
//       ) : isMassageService ? (
//         <div className="mt-5 max-w-[640px]">
//           <p className="text-base font-semibold leading-7 text-[#2f2629]">
//             The 6 main types of massage services offered by Ritas beauty parlour are mentioned below.
//           </p>
//           <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
//             {subcategories.map((subService) => (
//               <li key={typeof subService === "string" ? subService : subService.id}>
//                 {getName(subService)}
//               </li>
//             ))}
//           </ol>
//           {service.processDescription && (
//             <p className="mt-5 whitespace-pre-line text-base leading-[1.8] text-black">
//               {service.processDescription}
//             </p>
//           )}
//         </div>
//       ) : !isMakeupService ? (
//         <>
//           <p className="mt-3 max-w-[640px] text-base font-semibold leading-7 text-[#2f2629]">
//             The {subcategories.length} main types of {service.name.toLowerCase()}{" "}
//             services that Rita's Beauty World offers are mentioned below.
//           </p>

//           <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">

//         {/* Subcategories Navigation */}
//         <nav
//           aria-label={`${service.name} subcategories`}
//           className="sticky top-[164px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
//         >
//           {subcategories.length === 0 && (
//             <p className="px-2 py-4 text-base leading-6 text-gray-500">
//               No subcategories available.
//             </p>
//           )}

//           {subcategories.map((item, index) => {
//             const name = getName(item);
//             const isSubActive = selectedSubName === name;

//             return (
//               <button
//                 key={`${name}-${index}`}
//                 type="button"
//                 onClick={() => selectSubcategory(item)}
//                 aria-pressed={isSubActive}
//                 className={`relative flex min-h-[52px] w-[150px] shrink-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-base transition-all duration-200 md:w-full ${
//                   isSubActive
//                     ? "border-[#f3d3dc] bg-white shadow-[0_3px_12px_rgba(165,46,83,0.10)]"
//                     : "border-[#f6f1f2] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#f0d6de]"
//                 }`}
//               >
//                 {isSubActive && (
//                   <span className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-[#9b1f4a]" />
//                 )}

//                 <span
//                   className={`text-base leading-[1.4] ${
//                     isSubActive
//                       ? "font-bold text-[#4a1a2c]"
//                       : "font-semibold text-[#5d5256]"
//                   }`}
//                 >
//                   {index + 1}. {name}
//                 </span>

//                 <ChevronRight
//                   size={16}
//                   className="shrink-0 text-[#b9a5ab]"
//                 />
//               </button>
//             );
//           })}
//         </nav>

//         {/* Subcategory Details */}
//         <div className="min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6">
//           {subcategories.length === 0 && (
//             <p className="rounded-lg border border-[#f1e6e9] p-4 text-base leading-7 text-[#77686c]">
//               Detailed treatment information is not available yet.
//             </p>
//           )}

//           {subcategories.map((sub, subIndex) => {
//             const subName = getName(sub);
//             const isSelectedSub = subName === selectedSubName;

//             // const detailItems = getNestedItems(sub);
//             // const accordionItems = isNailCareService
//             //   ? detailItems.filter(hasMeaningfulNestedContent)
//             //   : detailItems;

//             const detailItems = getNestedItems(sub);

// // Items with descriptions or meaningful nested content
// const accordionItems = detailItems.filter(hasMeaningfulNestedContent);

// // Items with names but no descriptions
// const nameOnlyItems = detailItems.filter(
//   (item) =>
//     !hasMeaningfulNestedContent(item) &&
//     getName(item).trim().length > 0
// );



//             const subDescription = getDescription(sub);

//             return (
//               <div key={`${subName}-${subIndex}`} hidden={!isSelectedSub}>

//                 {/* Subcategory Heading */}
//                 <div className="flex items-center gap-2">
//                   <h4 className="text-xl font-bold text-[#4a1a2c]">
//                     {subIndex + 1}. {subName}
//                   </h4>

//                   <MainIcon
//                     size={20}
//                     strokeWidth={1.8}
//                     className="text-[#a94c64]"
//                   />
//                 </div>

//                 <span className="mt-2 block h-[2px] w-[170px] max-w-full bg-[#d98fa3]" />

//                 {/* Subcategory Description */}
//                 {subDescription && (
//                   <div className="mt-5">
//                     {isNailCareService ? (
//                       <DescriptionParagraphs description={subDescription} />
//                     ) : (
//                       <p className="text-base leading-[1.8] text-black">
//                         {subDescription}
//                       </p>
//                     )}
//                   </div>
//                 )}

//                 {/* Name-only Subcategories: Display as a Normal Numbered List */}
// {nameOnlyItems.length > 0 && (
//   <div className="mt-4">
//     <p className="text-base font-semibold leading-7 text-[#2f2629]">
//       The {nameOnlyItems.length} main types of{" "}
//       {subName.toLowerCase()} services offered by Ritas Beauty Parlour
//       are mentioned below.
//     </p>

//     <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
//       {nameOnlyItems.map((item, index) => (
//         <li key={`${getName(item)}-${index}`}>
//           {getName(item)}
//         </li>
//       ))}
//     </ol>
//   </div>
// )}

//                 {accordionItems.length > 0 && (
//                   <>
//                     <p className="mt-4 text-base font-semibold leading-7 text-[#2f2629]">
//                       The {accordionItems.length} {subName.toLowerCase()} services
//                       offered by Rita's Beauty World are mentioned below.
//                     </p>

//                     {/* Treatment Accordion */}
//                     <div className="mt-5">
//                   {accordionItems.map((item, index) => {
//                     const name = getName(item);
//                     const key = `${subName}-${name}-${index}`;
//                     const isExpanded = expandedIndex === index;
//                     const isReadMore = readMoreKey === key;
//                     const nestedItems = getNestedItems(item);

//                     const itemDescription = getDescription(item);

//                     const canReadMore =
//                       index === 0 &&
//                       (itemDescription.length > 150 || nestedItems.length > 0);

//                     const shouldTruncate = index === 0 && !isReadMore;

//                     return (
//                       <section
//                         key={key}
//                         className={`mb-3 overflow-hidden rounded-xl border transition-colors ${
//                           isExpanded
//                             ? "border-[#f3cdd8] bg-[#fffafb] shadow-[0_3px_12px_rgba(165,46,83,0.07)]"
//                             : "border-[#f3eeee] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#ead5db]"
//                         }`}
//                       >
//                         <button
//                           type="button"
//                           aria-expanded={isExpanded}
//                           onClick={() => {
//                             setExpandedIndex((current) =>
//                               current === index ? -1 : index
//                             );
//                             setReadMoreKey("");
//                           }}
//                           className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-base sm:px-5"
//                         >
//                           <span
//                             className={`text-base font-bold leading-6 ${
//                               isExpanded ? "text-[#8f1f48]" : "text-[#3d3135]"
//                             }`}
//                           >
//                             {index + 1}. {name}
//                           </span>

//                           <span
//                             className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
//                               isExpanded
//                                 ? "border-[#b34a68] text-[#b34a68]"
//                                 : "border-[#cbb8be] text-[#b9a3aa]"
//                             }`}
//                           >
//                             {isExpanded ? (
//                               <ChevronUp size={16} />
//                             ) : (
//                               <ChevronDown size={16} />
//                             )}
//                           </span>
//                         </button>

//                         <div hidden={!isExpanded} className="px-4 pb-4 sm:px-5">
//                           {itemDescription && (isNailCareService ? (
//                             <DescriptionParagraphs description={itemDescription} />
//                           ) : (
//                             <p
//                               className={`text-base leading-7 text-black ${
//                                 shouldTruncate ? "line-clamp-3" : ""
//                               }`}
//                             >
//                               {itemDescription}
//                             </p>
//                           ))}

//                           {nestedItems.length > 0 && isReadMore && (
//                             <NestedSubserviceList items={nestedItems} />
//                           )}

//                           {canReadMore && (
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 setReadMoreKey((current) =>
//                                   current === key ? "" : key
//                                 )
//                               }
//                               className="mt-2 inline-flex items-center gap-1 text-base font-bold text-[#8f1f48] hover:underline"
//                             >
//                               {isReadMore ? "Read less" : "Read more"}
//                               {isReadMore ? (
//                                 <ChevronUp size={16} />
//                               ) : (
//                                 <ChevronDown size={16} />
//                               )}
//                             </button>
//                           )}
//                         </div>
//                       </section>
//                     );
//                   })}
//                     </div>
//                   </>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//           </div>
//         </>
//       ) : null}
//     </article>
//   );
// }

// /* ------------------------------------------------------------------ */
// /* Main Services Section                                               */
// /* ------------------------------------------------------------------ */

// export default function ServicesSection({
//   services = [],
//   heading = "Services offered by Rita's Beauty World",
//   description,
// }: ServicesSectionProps) {
//   const [activeServiceId, setActiveServiceId] = useState(
//     services[0]?.id ?? ""
//   );
//   const [serviceTrees, setServiceTrees] = useState<Record<string, Service>>({});
//   const [loadingServiceId, setLoadingServiceId] = useState<string | null>(null);
//   const [treeErrors, setTreeErrors] = useState<Record<string, string>>({});
//   const requestsInFlight = useRef(new Set<string>());

//   const activeBaseService =
//     services.find((service) => service.id === activeServiceId) ?? services[0];
//   const activeService = activeBaseService
//     ? serviceTrees[activeBaseService.id] ?? activeBaseService
//     : undefined;

//   const loadServiceTree = useCallback(async (service: Service) => {
//     if (serviceTrees[service.id]) return;

//     if (requestsInFlight.current.has(service.id)) {
//       setLoadingServiceId(service.id);
//       return;
//     }

//     const endpoint = `${API_BASE_URL}/api/services/${encodeURIComponent(service.id)}/tree`;
//     requestsInFlight.current.add(service.id);
//     setLoadingServiceId(service.id);
//     setTreeErrors((current) => {
//       const next = { ...current };
//       delete next[service.id];
//       return next;
//     });

//     try {
//       const response = await fetch(endpoint, { cache: "no-store" });
//       const result = (await response.json()) as ServiceTreeResponse;
//       const tree = result.data;

//       if (!response.ok || !result.success || !tree || tree.id !== service.id) {
//         throw new Error(
//           result.message ||
//             `Request to ${endpoint} returned an invalid service tree with status ${response.status}.`
//         );
//       }

//       setServiceTrees((current) => ({
//         ...current,
//         [service.id]: getServiceFromTree(service, tree),
//       }));
//     } catch (cause) {
//       const message =
//         cause instanceof Error ? cause.message : `Request to ${endpoint} failed.`;
//       console.error(`[Services] ${message}`);
//       setTreeErrors((current) => ({ ...current, [service.id]: message }));
//     } finally {
//       requestsInFlight.current.delete(service.id);
//       setLoadingServiceId((current) =>
//         current === service.id ? null : current
//       );
//     }
//   }, [serviceTrees]);

//   const selectService = (service: Service) => {
//     if (service.id !== activeServiceId) {
//       setActiveServiceId(service.id);
//     }

//     void loadServiceTree(service);

//     scrollToElementTop("services");
//   };

//   const introText =
//     description ??
//     `The main ${services.length || 6} services offered by Rita's Beauty World include expert hair care, rejuvenating skin care, flawless makeup, impeccable nail care, silky-smooth hair removal, and relaxing massage.`;

//   return (
//     <section
//       id="services"
//       aria-labelledby="services-heading"
//       className="bg-[#fffafa] px-4 pb-8 pt-12 font-sans sm:px-7 sm:pb-10 sm:pt-16 lg:px-10 lg:pb-12"
//     >
//       <div className="mx-auto max-w-[1280px]">

//         {/* Main H1 Heading */}
//         <header className="mx-auto max-w-4xl text-center">
//           <h2
//   id="services-heading"
//   className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
// >
//   {heading}
// </h2>

//           <div className="mx-auto mt-3 flex w-12 items-center justify-center gap-1">
//             <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
//             <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
//           </div>

//           {/* Introduction */}
//           <p className="mx-auto mt-4 max-w-[780px] text-base leading-7 text-black">
//             {introText}
//           </p>

//           <p className="mx-auto mt-3 max-w-[780px] text-base leading-7 text-black">
//             The detailed services offered by our beauty parlour and salon
//             mentioned in the below list.
//           </p>
//         </header>

//         {/* Empty State */}
//         {services.length === 0 && (
//           <p className="mt-6 text-center text-base text-gray-500">
//             No services are available at the moment.
//           </p>
//         )}

//         {services.length > 0 && (
//           <div className="mt-6 grid grid-cols-1 items-start gap-5 md:grid-cols-[210px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-6">

//             {/* Main Service Navigation */}
//             <nav
//               aria-label="Main service categories"
//               className="sticky top-[80px] z-30 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start flex-row gap-3 overflow-x-auto bg-[#fffafa] px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:-mx-7 sm:w-[calc(100%+3.5rem)] sm:px-7 md:static md:z-auto md:mx-0 md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:p-0 md:shadow-none"
//             >
//               {services.map((service) => {
//                 const Icon = iconMap[service.icon ?? ""] ?? Sparkles;
//                 const isActive = activeService?.id === service.id;

//                 return (
//                   <button
//                     key={service.id}
//                     type="button"
//                     onClick={() => selectService(service)}
//                     aria-pressed={isActive}
//                     className={`group relative flex min-h-[72px] w-[200px] shrink-0 items-center gap-3 rounded-2xl border px-3 py-3 text-left text-base transition-all duration-200 md:w-full ${
//                       isActive
//                         ? "border-[#e48aa6] bg-white shadow-[0_4px_16px_rgba(165,46,83,0.14)]"
//                         : "border-transparent bg-white shadow-[0_2px_10px_rgba(95,30,50,0.05)] hover:border-[#f0d6de]"
//                     }`}
//                   >
//                     <span
//                       className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
//                         isActive
//                           ? "bg-[#8f1f48] text-white"
//                           : "bg-[#fff0f4] text-[#b45b77]"
//                       }`}
//                     >
//                       <Icon size={20} strokeWidth={1.8} />
//                     </span>

//                     <span
//                       className={`min-w-0 flex-1 text-base font-semibold leading-6 ${
//                         isActive ? "text-[#5e1b36]" : "text-[#4c4146]"
//                       }`}
//                     >
//                       {service.name}
//                     </span>

//                     <ChevronRight
//                       size={16}
//                       className={`shrink-0 ${
//                         isActive ? "text-[#a52e53]" : "text-[#bba9ae]"
//                       }`}
//                     />
//                   </button>
//                 );
//               })}
//             </nav>

//             {/* All Service Panels */}
//             <div className="min-w-0">
//               {services.map((service, index) => (
//                 <ServicePanel
//                   key={service.id}
//                   service={serviceTrees[service.id] ?? service}
//                   serviceNumber={index + 1}
//                   isActive={service.id === activeService?.id}
//                   isLoading={loadingServiceId === service.id}
//                   error={treeErrors[service.id]}
//                   onRetry={() => void loadServiceTree(service)}
//                 />
//               ))}
//             </div>

//           </div>
//         )}
//       </div>
//     </section>
//   );
// }






"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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
import type { Service, SubService } from "@/types/service";
import {
  createServiceAnchorSegment,
  getServiceAnchorId,
  getSubserviceAnchorId,
  SERVICE_ANCHOR_NAVIGATION_EVENT,
} from "@/lib/serviceAnchors";

type ServicesSectionProps = {
  services?: Service[];
  heading?: string;
  description?: string;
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

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://p377pdgqaa.execute-api.ap-southeast-2.amazonaws.com"
).replace(/\/+$/, "");

type ServiceTreeResponse = {
  success: boolean;
  data?: {
    id: string;
    name: string;
    title: string;
    description?: string;
    subServices?: SubService[];
  };
  message?: string;
};

const massageServiceOrder = [
  "Basic Body Massage",
  "Olive Oil Massage",
  "Cream Body Massage",
  "Half Leg Massage",
  "Full Leg Massage",
  "Back Massage",
];

function getName(item: SubService): string {
  if (typeof item === "string") return item;
  return item.name || item.title || "Treatment";
}

function getDescription(item: SubService): string {
  if (
    typeof item === "string" ||
    typeof item.description !== "string" ||
    item.description.trim().length === 0
  ) {
    return "";
  }

  return item.description;
}

function getNestedItems(item: SubService): SubService[] {
  if (typeof item === "string") return [];
  return item.subServices ?? item.subservices ?? item.items ?? [];
}

function normalizeDescriptionNewlines(description: string): string {
  // Support both actual newline characters and escaped newline sequences
  // returned by APIs (for example, the literal characters \n\n).
  return description.replace(/\\r\\n|\\n|\\r/g, "\n");
}

function DescriptionParagraphs({ description }: { description: string }) {
  const normalizedDescription = normalizeDescriptionNewlines(description);
  const paragraphs = normalizedDescription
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
  const description = getDescription(item);
  if (!description) return false;

  const paragraphs = normalizeDescriptionNewlines(description)
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return paragraphs.length > 1;
}

function hasMeaningfulNestedContent(item: SubService): boolean {
  if (getDescription(item)) return true;
  return getNestedItems(item).some(hasMeaningfulNestedContent);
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

function findSubservicePath(
  items: SubService[],
  targetSlug: string
): SubService[] | undefined {
  for (const item of items) {
    if (createServiceAnchorSegment(getName(item)) === targetSlug) {
      return [item];
    }

    const nestedPath = findSubservicePath(getNestedItems(item), targetSlug);
    if (nestedPath) return [item, ...nestedPath];
  }
}

function containsSubserviceSlug(item: SubService, targetSlug?: string): boolean {
  if (!targetSlug) return false;

  return (
    createServiceAnchorSegment(getName(item)) === targetSlug ||
    getNestedItems(item).some((child) =>
      containsSubserviceSlug(child, targetSlug)
    )
  );
}

function sortMassageServices(items: SubService[]): SubService[] {
  return [...items].sort((first, second) => {
    const firstIndex = massageServiceOrder.indexOf(getName(first));
    const secondIndex = massageServiceOrder.indexOf(getName(second));
    return (firstIndex === -1 ? Infinity : firstIndex) -
      (secondIndex === -1 ? Infinity : secondIndex);
  });
}

function appendDescription(description: string, additionalDescription: string): string {
  if (!additionalDescription || description.includes(additionalDescription)) {
    return description;
  }

  return [description, additionalDescription].filter(Boolean).join("\n\n");
}

function normalizeDisplayName(item: SubService): string {
  return getName(item).trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function deduplicateByName(
  items: SubService[],
  preserveDistinctRecords: (item: SubService) => boolean = () => false
): SubService[] {
  const seenIds = new Set<string>();
  const seenNames = new Set<string>();

  return items.filter((item) => {
    const id = typeof item === "string" ? undefined : item.id;
    const name = normalizeDisplayName(item);

    if (id && seenIds.has(id)) return false;
    if (id) seenIds.add(id);
    if (preserveDistinctRecords(item)) return true;
    if (seenNames.has(name)) return false;
    seenNames.add(name);
    return true;
  });
}

function prepareRemovalCategory(category: SubService): SubService {
  if (typeof category === "string") return category;

  const children = getNestedItems(category);
  const process = children.find((child) => getName(child) === "Process");
  const processDescription = process ? getDescription(process) : "";

  return {
    ...category,
    description: appendDescription(getDescription(category), processDescription),
    // The API currently contains legacy duplicate child records with distinct
    // IDs but identical display names. Keep the first API record for each name.
    subServices: deduplicateByName(
      children.filter((child) => getName(child) !== "Process")
    ),
  };
}

function isSkinProcessRecord(item: SubService): boolean {
  const name = normalizeDisplayName(item);
  return name === "process" || name.endsWith(" process");
}

function prepareSkinCategory(category: SubService): SubService {
  if (typeof category === "string") return category;

  const children = getNestedItems(category);
  const process = children.find(isSkinProcessRecord);
  const processDescription = process ? getDescription(process) : "";
  const isFacial = normalizeDisplayName(category) === "facial";

  return {
    ...category,
    description: appendDescription(getDescription(category), processDescription),
    subServices: deduplicateByName(
      children.filter((child) => !isSkinProcessRecord(child)),
      // These are explicitly retained when the API supplies distinct records.
      (child) =>
        isFacial && normalizeDisplayName(child) === "anti-aging facial"
    ),
  };
}

type HairProcessContent = {
  steps: SubService[];
};

type HairCategoryWithProcess = SubService & {
  hairProcess?: HairProcessContent;
};

function prepareHairCategory(category: SubService): SubService {
  if (typeof category === "string") return category;

  const children = getNestedItems(category);
  const process = children.find((child) => {
    const name = normalizeDisplayName(child);
    return name === "process" || name.endsWith(" process");
  });

  if (!process) return category;

  const preparedCategory: HairCategoryWithProcess = {
    ...category,
    // A process record is continuation text for its parent service, not a
    // separate sub-service/card or heading.
    description: appendDescription(
      getDescription(category),
      getDescription(process)
    ),
    subServices: children.filter((child) => child !== process),
    hairProcess: {
      steps: getNestedItems(process),
    },
  };

  return preparedCategory;
}

function getServiceFromTree(
  service: Service,
  tree: NonNullable<ServiceTreeResponse["data"]>
): Service {
  const subcategories = tree.subServices ?? [];

  if (service.id === "makeup") {
    return {
      ...service,
      name: tree.name,
      title: tree.title,
      description: tree.description,
      subcategories: [],
    };
  }

  if (service.id === "removal") {
    return {
      ...service,
      name: tree.name,
      title: tree.title,
      description: tree.description,
      subcategories: subcategories.map(prepareRemovalCategory),
    };
  }

  if (service.id === "skin") {
    return {
      ...service,
      name: tree.name,
      title: tree.title,
      description: tree.description,
      subcategories: deduplicateByName(subcategories).map(prepareSkinCategory),
    };
  }

  if (service.id === "hair") {
    return {
      ...service,
      name: tree.name,
      title: tree.title,
      description: tree.description,
      subcategories: subcategories.map(prepareHairCategory),
    };
  }

  if (service.id !== "massage") {
    return {
      ...service,
      name: tree.name,
      title: tree.title,
      description: tree.description,
      subcategories,
    };
  }

  const massageProcess = subcategories.find(
    (subService) => getName(subService) === "Massage Process"
  );
  const processDescription = massageProcess
    ? getDescription(massageProcess)
    : "";
  const mainDescription = getDescription(tree);

  return {
    ...service,
    name: tree.name,
    title: tree.title,
    description: mainDescription,
    processDescription,
    subcategories: sortMassageServices(
      subcategories.filter((subService) => getName(subService) !== "Massage Process")
    ),
  };
}

// function NestedSubserviceList({
//   items,
//   isHairService = false,
// }: {
//   items: SubService[];
//   isHairService?: boolean;
// }) {
//   if (items.length === 0) return null;

//   // A Process record is continuation copy for the item immediately above it.
//   // Never render it as a separate bullet, label, or indented child.
//   const visibleItems = isHairService
//     ? items.filter((item) => {
//         const name = normalizeDisplayName(item);
//         return name !== "process" && !name.endsWith(" process");
//       })
//     : items;

//   if (visibleItems.length === 0) return null;

//   return (
//     <ul className="mt-3 space-y-4">
//       {visibleItems.map((item, index) => {
//         const rawNestedItems = getNestedItems(item);
//         const processRecord = isHairService
//           ? rawNestedItems.find((nestedItem) => {
//               const name = normalizeDisplayName(nestedItem);
//               return name === "process" || name.endsWith(" process");
//             })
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
//         const processSteps = processRecord
//           ? getNestedItems(processRecord)
//           : [];

//         return (
//           <li
//             key={`${getName(item)}-${index}`}
//             className="overflow-hidden rounded-xl border border-[#f3eeee] bg-white p-4 text-base leading-7 text-[#66585d] shadow-[0_1px_6px_rgba(65,20,40,0.04)] transition-colors hover:border-[#ead5db]"
//           >
//             <span className="flex items-start gap-2">
//               <CircleDot
//                 size={16}
//                 className="mt-1 shrink-0 text-[#b34a68]"
//               />
//               <span className="font-bold text-black">{getName(item)}</span>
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
//                   <li key={`${getName(step)}-${stepIndex}`}>
//                     {getName(step) && getName(step) !== "Treatment" ? (
//                       <>
//                         <span className="font-semibold">{getName(step)}:</span>{" "}
//                         {getDescription(step)}
//                       </>
//                     ) : (
//                       getDescription(step)
//                     )}
//                   </li>
//                 ))}
//               </ol>
//             )}

//             <NestedSubserviceList
//               items={nestedItems}
//               isHairService={isHairService}
//             />
//           </li>
//         );
//       })}
//     </ul>
//   );
// }

// function ExpandableHairDescription({ description }: { description: string }) {
//   const [isReadMore, setIsReadMore] = useState(false);
//   const [canReadMore, setCanReadMore] = useState(false);
//   const descriptionRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (isReadMore) return;

//     const element = descriptionRef.current;
//     if (!element) return;

//     const checkOverflow = () => {
//       setCanReadMore(element.scrollHeight > element.clientHeight + 1);
//     };

//     checkOverflow();
//     window.addEventListener("resize", checkOverflow);

//     return () => window.removeEventListener("resize", checkOverflow);
//   }, [description, isReadMore]);

//   return (
//     <div className="mt-2 text-black">
//       <div
//         ref={descriptionRef}
//         className={isReadMore ? "" : "line-clamp-3"}
//       >
//         <DescriptionParagraphs description={description} />
//       </div>

//       {canReadMore && (
//         <button
//           type="button"
//           onClick={() => setIsReadMore((current) => !current)}
//           className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-[#8f1f48] hover:underline"
//         >
//           {isReadMore ? "Read less" : "Read more"}
//           {isReadMore ? (
//             <ChevronUp size={15} />
//           ) : (
//             <ChevronDown size={15} />
//           )}
//         </button>
//       )}
//     </div>
//   );
// }

function ExpandableHairDescription({
  description,
}: {
  description: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const descriptionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = descriptionRef.current;
    if (!element) return;

    const checkOverflow = () => {
      setHasOverflow(element.scrollHeight > element.clientHeight + 1);
    };

    checkOverflow();

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(element);

    return () => observer.disconnect();
  }, [description]);

  return (
    <div className="mt-2">
      <div
        ref={descriptionRef}
        className={`text-base leading-7 text-black ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        <DescriptionParagraphs description={description} />
      </div>

      {(hasOverflow || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          className="mt-2 inline-flex items-center gap-1 text-base font-bold text-[#8f1f48] hover:underline"
        >
          {expanded ? "Read less" : "Read more"}
          {expanded ? (
            <ChevronUp size={16} />
          ) : (
            <ChevronDown size={16} />
          )}
        </button>
      )}
    </div>
  );
}


function NestedSubserviceList({
  items,
  serviceId,
  anchorSubserviceSlug,
  isHairService = false,
  isFirstLevel = true,
}: {
  items: SubService[];
  serviceId: string;
  anchorSubserviceSlug?: string;
  isHairService?: boolean;
  isFirstLevel?: boolean;
}) {
  const visibleItems = isHairService
  ? items.filter((item) => {
      const name = normalizeDisplayName(item);
      return name !== "process" && !name.endsWith(" process");
    })
  : items;

  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({
    0: true,
  });

  if (!visibleItems.length) return null;

  return (
    <ul className="mt-3 space-y-4">
      {visibleItems.map((item, index) => {
        const rawNestedItems = getNestedItems(item);

        const processRecord = isHairService
  ? rawNestedItems.find((nestedItem) => {
      const name = normalizeDisplayName(nestedItem);
      return name === "process" || name.endsWith(" process");
    })
  : undefined;

        const nestedItems = isHairService
          ? rawNestedItems.filter(
              (nestedItem) => nestedItem !== processRecord
            )
          : rawNestedItems;

        const itemDescription = isHairService
          ? appendDescription(
              getDescription(item),
              processRecord ? getDescription(processRecord) : ""
            )
          : getDescription(item);

        const processSteps = processRecord
          ? getNestedItems(processRecord)
          : [];

        const isExpanded =
          containsSubserviceSlug(item, anchorSubserviceSlug) ||
          (expandedItems[index] ?? false);

        const isFirstCard =
          isHairService && isFirstLevel && index === 0;

        return (
          <li
            key={`${getName(item)}-${index}`}
            id={getSubserviceAnchorId(serviceId, getName(item))}
            className="scroll-mt-28 overflow-hidden rounded-xl border border-[#f3eeee] bg-white p-4 text-base leading-7 text-[#66585d] shadow-[0_1px_6px_rgba(65,20,40,0.04)] transition-colors hover:border-[#ead5db]"
          >
            {/* Dropdown heading */}
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() =>
                setExpandedItems((current) => ({
                  ...current,
                  [index]: !isExpanded,
                }))
              }
              className="flex w-full items-center justify-between gap-3 text-left"
            >
              <span className="flex min-w-0 items-start gap-2">
                <span className="shrink-0 font-bold text-[#b34a68]">
  {index + 1}.
</span>

                <span className="font-bold text-[#8f1f48]">
  {getName(item)}
</span>
              </span>

              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                  isExpanded
                    ? "border-[#b34a68] text-[#b34a68]"
                    : "border-[#cbb8be] text-[#b9a3aa]"
                }`}
              >
                {isExpanded ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </span>
            </button>

            {/* Dropdown content */}
            {isExpanded && (
              <div className="pt-1">
                {itemDescription && (
                  <>
                    {isFirstCard ? (
                      <ExpandableHairDescription
                        description={itemDescription}
                      />
                    ) : (
                      <div className="mt-2 text-black">
                        <DescriptionParagraphs
                          description={itemDescription}
                        />
                      </div>
                    )}
                  </>
                )}

                {/* Process steps */}
                {isHairService && processSteps.length > 0 && (
                  <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
                    {processSteps.map((step, stepIndex) => (
                      <li key={`${getName(step)}-${stepIndex}`}>
                        {getName(step) ? (
  <>
    <span className="font-semibold">{getName(step)}:</span>{" "}
    {getDescription(step)}
  </>
) : (
  getDescription(step)
)}
                      </li>
                    ))}
                  </ol>
                )}

                {/* Nested subservices */}
                <NestedSubserviceList
                  items={nestedItems}
                  serviceId={serviceId}
                  anchorSubserviceSlug={anchorSubserviceSlug}
                  isHairService={isHairService}
                  isFirstLevel={false}
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
/* ------------------------------------------------------------------ */
/* Mobile scroll helper                                                */
/* ------------------------------------------------------------------ */

function scrollToElementTop(elementId: string) {
  if (typeof window === "undefined" || window.innerWidth >= 768) return;

  const element = document.getElementById(elementId);
  if (!element) return;

  const headerOffset = 80;

  const top =
    element.getBoundingClientRect().top +
    window.scrollY -
    headerOffset;

  window.scrollTo({
    top: Math.max(0, top),
    behavior: "smooth",
  });
}

function MakeupStaticContent() {
  return (
    <div className="mt-5 max-w-[760px] space-y-5 text-base leading-[1.8] text-black">
      <p>
        Makeup refers to substances and products that are applied to the face
        and body to enhance, highlight, or alter a person's physical appearance.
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
          <li>
            <strong>Step 1:</strong> The Ritas Beauty World owner, Rita Singh,
            who is a certified makeup artist, consults the customer herself to
            understand the occasion, outfit, preferred look, coverage, and any
            reference photographs.
          </li>
          <li>
            <strong>Step 2:</strong> Now, a makeup artist is assigned, and they
            do a skin assessment and consider the customer's skin type,
            sensitivity, dryness, oiliness, and visible concerns.
          </li>
          <li>
            <strong>Step 3:</strong> Then, the makeup artist cleanses and
            moisturises the skin appropriately before applying makeup.
          </li>
          <li>
            <strong>Step 4:</strong> After skin cleansing, the makeup artist
            proceeds to apply suitable base products and concealer to create
            the desired coverage.
          </li>
          <li>
            <strong>Step 5:</strong> At this step, the makeup artist applies eye
            makeup, brow products, blush, contour, highlighter, lip colour, etc.,
            as chosen by the customer.
          </li>
          <li>
            <strong>Step 6:</strong> At last, Ritas Beauty World’s makeup artist
            blends products evenly and checks the makeup in suitable lighting.
            The artist also confirms with customers if they’re comfortable with
            the look or need any changes.
          </li>
        </ol>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One panel per service                                               */
/* ------------------------------------------------------------------ */

type ServicePanelProps = {
  service: Service;
  serviceNumber: number;
  isActive: boolean;
  anchorTargetId?: string;
  anchorSubserviceSlug?: string;
  isLoading: boolean;
  error?: string;
  onRetry: () => void;
  onAnchorTargetRendered: (anchorId: string) => void;
};

function ServicePanel({
  service,
  serviceNumber,
  isActive,
  anchorTargetId,
  anchorSubserviceSlug,
  isLoading,
  error,
  onRetry,
  onAnchorTargetRendered,
}: ServicePanelProps) {
  const [activeSubService, setActiveSubService] = useState("");
  const [expandedIndex, setExpandedIndex] = useState<number>(0);
  const [readMoreKey, setReadMoreKey] = useState("");

  useEffect(() => {
    if (isActive) {
      const anchoredPath = anchorSubserviceSlug
        ? findSubservicePath(getSubcategories(service), anchorSubserviceSlug)
        : undefined;
      const anchoredSubservice = anchoredPath?.[0];

      setActiveSubService(anchoredSubservice ? getName(anchoredSubservice) : "");
      setExpandedIndex(0);
      setReadMoreKey("");
    }
  }, [isActive, anchorSubserviceSlug, service]);

  const subcategories = getSubcategories(service);

  const selectedSubcategory =
    subcategories.find((item) => getName(item) === activeSubService) ??
    subcategories[0];

  const selectedSubName = selectedSubcategory
    ? getName(selectedSubcategory)
    : "";
  const isMakeupService = service.id === "makeup";
  const isMassageService = service.id === "massage";
  const isNailCareService = service.id === "nails";
  const isSkinService = service.id === "skin";
  const isHairService = service.id === "hair";

  const MainIcon = iconMap[service.icon ?? ""] ?? Sparkles;

  useLayoutEffect(() => {
    if (!isActive || !anchorTargetId) return;

    const target = document.getElementById(anchorTargetId);
    if (!target || target.hidden || target.getClientRects().length === 0) return;

    onAnchorTargetRendered(anchorTargetId);
  }, [
    anchorTargetId,
    anchorSubserviceSlug,
    isActive,
    onAnchorTargetRendered,
    selectedSubName,
    service,
  ]);

  const selectSubcategory = (item: SubService) => {
    const name = getName(item);

    if (name !== selectedSubName) {
      setActiveSubService(name);
      setExpandedIndex(0);
      setReadMoreKey("");
    }

    scrollToElementTop(`service-${service.id}`);
  };

  return (
    <article
      id={getServiceAnchorId(service.id)}
      hidden={!isActive}
      className="scroll-mt-28 min-w-0 rounded-2xl bg-white p-5 shadow-[0_6px_30px_rgba(65,20,40,0.06)] sm:p-7 lg:p-9"
    >
      {/* Service Heading */}
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fdf0f3] text-[#a94c64]">
          <MainIcon size={22} strokeWidth={1.7} />
        </span>

        <div className="min-w-0">
          <h3 className="text-[22px] font-bold leading-tight text-[#7a2347] sm:text-2xl">
            {serviceNumber}. {service.name}
          </h3>
          <span className="mt-2 block h-[3px] w-14 bg-[#a94c64]" />
        </div>
      </div>

      {/* Service Description */}
      {!isMakeupService && getDescription(service) && (
        <div className="mt-5 max-w-[640px]">
          {isSkinService ? (
            <DescriptionParagraphs description={getDescription(service)} />
          ) : (
            <p
              className={`text-base leading-[1.8] text-black ${
                isMakeupService ? "whitespace-pre-line" : ""
              }`}
            >
              {getDescription(service)}
            </p>
          )}
        </div>
      )}

      {isMakeupService ? (
        <MakeupStaticContent />
      ) : isLoading ? (
        <p role="status" className="mt-6 text-base leading-7 text-[#77686c]">
          Loading {service.name.toLowerCase()} services...
        </p>
      ) : error ? (
        <div role="alert" className="mt-6 text-base leading-7 text-[#9b1f4a]">
          <p>
            Unable to load {service.name.toLowerCase()} services. {error}
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 inline-flex text-base font-bold text-[#8f1f48] hover:underline"
          >
            Try again
          </button>
        </div>
      ) : isMassageService ? (
        <div className="mt-5 max-w-[640px]">
          <p className="text-base font-semibold leading-7 text-[#2f2629]">
            The 6 main types of massage services offered by Ritas beauty parlour are mentioned below.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
            {subcategories.map((subService) => (
              <li
                key={typeof subService === "string" ? subService : subService.id}
                id={getSubserviceAnchorId(service.id, getName(subService))}
                className="scroll-mt-28"
              >
                {getName(subService)}
              </li>
            ))}
          </ol>
          {service.processDescription && (
            <p className="mt-5 whitespace-pre-line text-base leading-[1.8] text-black">
              {service.processDescription}
            </p>
          )}
        </div>
      ) : (
        <>
          <p className="mt-3 max-w-[640px] text-base font-semibold leading-7 text-[#2f2629]">
            The {subcategories.length} main types of {service.name.toLowerCase()}{" "}
            services that Rita's Beauty World offers are mentioned below.
          </p>

          <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[160px_minmax(0,1fr)]">

        {/* Subcategories Navigation */}
        <nav
          aria-label={`${service.name} subcategories`}
          className="sticky top-[164px] z-20 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start min-w-0 flex-row gap-2 overflow-x-auto bg-white px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:w-full sm:px-0 md:static md:z-auto md:mx-0 md:h-auto md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:py-0 md:shadow-none"
        >
          {subcategories.length === 0 && (
            <p className="px-2 py-4 text-base leading-6 text-gray-500">
              No subcategories available.
            </p>
          )}

          {subcategories.map((item, index) => {
            const name = getName(item);
            const isSubActive = selectedSubName === name;

            return (
              <button
                key={`${name}-${index}`}
                type="button"
                onClick={() => selectSubcategory(item)}
                aria-pressed={isSubActive}
                className={`relative flex min-h-[52px] w-[150px] shrink-0 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-base transition-all duration-200 md:w-full ${
                  isSubActive
                    ? "border-[#f3d3dc] bg-white shadow-[0_3px_12px_rgba(165,46,83,0.10)]"
                    : "border-[#f6f1f2] bg-white shadow-[0_1px_6px_rgba(65,20,40,0.04)] hover:border-[#f0d6de]"
                }`}
              >
                {isSubActive && (
                  <span className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-[#9b1f4a]" />
                )}

                <span
                  className={`text-base leading-[1.4] ${
                    isSubActive
                      ? "font-bold text-[#4a1a2c]"
                      : "font-semibold text-[#5d5256]"
                  }`}
                >
                  {index + 1}. {name}
                </span>

                <ChevronRight
                  size={16}
                  className="shrink-0 text-[#b9a5ab]"
                />
              </button>
            );
          })}
        </nav>

        {/* Subcategory Details */}
        <div className="min-w-0 rounded-xl border border-[#f5eeee] bg-white p-4 shadow-[0_3px_15px_rgba(65,20,40,0.035)] sm:p-6">
          {subcategories.length === 0 && (
            <p className="rounded-lg border border-[#f1e6e9] p-4 text-base leading-7 text-[#77686c]">
              Detailed treatment information is not available yet.
            </p>
          )}

          {subcategories.map((sub, subIndex) => {
            const subName = getName(sub);
            const isSelectedSub = subName === selectedSubName;

            // Hair API records use a nested child named "Process" (or
            // "Hair Colouring Process") for continuation copy. Treat that
            // record as part of the parent description at render time too,
            // so it cannot become a pointer or accordion card even if the
            // tree has not passed through prepareHairCategory.
            const rawDetailItems = getNestedItems(sub);
            const hairProcessRecord = isHairService
              ? rawDetailItems.find((item) => {
                  const name = normalizeDisplayName(item);
                  return name === "process" || name.endsWith(" process");
                })
              : undefined;
            const detailItems = isHairService
              ? rawDetailItems.filter((item) => item !== hairProcessRecord)
              : rawDetailItems;
            const subDescription = isHairService
              ? appendDescription(
                  getDescription(sub),
                  hairProcessRecord ? getDescription(hairProcessRecord) : ""
                )
              : getDescription(sub);
            const storedHairProcess =
              isHairService && typeof sub !== "string"
                ? (sub as HairCategoryWithProcess).hairProcess
                : undefined;
            const hairProcess = hairProcessRecord
              ? { steps: getNestedItems(hairProcessRecord) }
              : storedHairProcess;

            // Skin treatments with multiple paragraphs (or their own nested
            // content) remain expandable. Single-paragraph Skin treatments
            // are displayed as ordinary numbered pointers instead.
            // Hair sub-services (including Haircut) must show each child
            // description and its nested Process description together. Do not
            // put these records inside accordions: that previously hid Process
            // copy for every item except the first expandable entry.
            const accordionItems = isHairService
              ? []
              : isSkinService
                ? detailItems.filter(
                    (item) =>
                      hasMultipleDescriptionParagraphs(item) ||
                      getNestedItems(item).length > 0
                  )
                : detailItems.filter(hasMeaningfulNestedContent);

            // Hair children are rendered by NestedSubserviceList below so
            // their descriptions and Process paragraphs remain together.
            const pointerItems = isHairService
              ? []
              : detailItems.filter(
                  (item) =>
                    !accordionItems.includes(item) &&
                    getName(item).trim().length > 0
                );

            return (
              <div
                key={`${subName}-${subIndex}`}
                id={getSubserviceAnchorId(service.id, subName)}
                hidden={!isSelectedSub}
                className="scroll-mt-28"
              >

                {/* Subcategory Heading */}
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-bold text-[#4a1a2c]">
                    {subIndex + 1}. {subName}
                  </h4>

                  <MainIcon
                    size={20}
                    strokeWidth={1.8}
                    className="text-[#a94c64]"
                  />
                </div>

                <span className="mt-2 block h-[2px] w-[170px] max-w-full bg-[#d98fa3]" />

                {/* Subcategory Description */}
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

                {/* Nested Hair process steps continue beneath the parent description.
                    The process record itself is not given a heading or card. */}
                {hairProcess && hairProcess.steps.length > 0 && (
                  <ol className="mt-4 list-decimal space-y-3 pl-6 text-base leading-7 text-black">
                    {hairProcess.steps.map((step, index) => (
                      <li key={`${getName(step)}-${index}`}>
                        <span className="font-semibold">{getName(step)}:</span>{" "}
                        {getDescription(step)}
                      </li>
                    ))}
                  </ol>
                )}

                {/* Hair children are always rendered directly. Each child shows
                    its own description followed by its Process description as
                    a second, left-aligned paragraph, without a Process heading. */}
                {isHairService && detailItems.length > 0 && (
                  <div className="mt-4">
                    <NestedSubserviceList
                      items={detailItems}
                      serviceId={service.id}
                      anchorSubserviceSlug={anchorSubserviceSlug}
                      isHairService
                    />
                  </div>
                )}

                {/* Simple sub-services: show as a normal numbered list. */}
                {pointerItems.length > 0 && (
                  <div className="mt-4">
                    <p className="text-base font-semibold leading-7 text-[#2f2629]">
                      The {pointerItems.length} main types of {subName.toLowerCase()} services
                      offered by Ritas Beauty Parlour are mentioned below.
                    </p>

                    <ol className="mt-3 list-decimal space-y-2 pl-6 text-base leading-7 text-black">
                      {pointerItems.map((item, index) => (
                        <li
                          key={`${getName(item)}-${index}`}
                          id={getSubserviceAnchorId(service.id, getName(item))}
                          className="scroll-mt-28"
                        >
                          <span className="font-medium">{getName(item)}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {accordionItems.length > 0 && (
                  <>
                    <p className="mt-4 text-base font-semibold leading-7 text-[#2f2629]">
                      The {accordionItems.length} {subName.toLowerCase()} services
                      offered by Rita's Beauty World are mentioned below.
                    </p>

                    {/* Treatment Accordion */}
                    <div className="mt-5">
                  {accordionItems.map((item, index) => {
                    const name = getName(item);
                    const key = `${subName}-${name}-${index}`;
                    const isExpanded =
                      expandedIndex === index ||
                      containsSubserviceSlug(item, anchorSubserviceSlug);
                    const isReadMore =
                      readMoreKey === key ||
                      containsSubserviceSlug(item, anchorSubserviceSlug);
                    const nestedItems = getNestedItems(item);

                    const itemDescription = getDescription(item);

                    const canReadMore =
                      index === 0 &&
                      (itemDescription.length > 150 || nestedItems.length > 0);

                    const shouldTruncate = index === 0 && !isReadMore;

                    return (
                      <section
                        key={key}
                        id={getSubserviceAnchorId(service.id, name)}
                        className={`scroll-mt-28 mb-3 overflow-hidden rounded-xl border transition-colors ${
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
                          <span
                            className={`text-base font-bold leading-6 ${
                              isExpanded ? "text-[#8f1f48]" : "text-[#3d3135]"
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
                              <ChevronUp size={16} />
                            ) : (
                              <ChevronDown size={16} />
                            )}
                          </span>
                        </button>

                        <div hidden={!isExpanded} className="px-4 pb-4 sm:px-5">
                          {itemDescription && (isNailCareService || isSkinService ? (
                            <DescriptionParagraphs description={itemDescription} />
                          ) : (
                            <p
                              className={`text-base leading-7 text-black ${
                                shouldTruncate ? "line-clamp-3" : ""
                              }`}
                            >
                              {itemDescription}
                            </p>
                          ))}

                          {nestedItems.length > 0 && isReadMore && (
                            <NestedSubserviceList
                              items={nestedItems}
                              serviceId={service.id}
                              anchorSubserviceSlug={anchorSubserviceSlug}
                              isHairService={isHairService}
                            />
                          )}

                          {canReadMore && (
                            <button
                              type="button"
                              onClick={() =>
                                setReadMoreKey((current) =>
                                  current === key ? "" : key
                                )
                              }
                              className="mt-2 inline-flex items-center gap-1 text-base font-bold text-[#8f1f48] hover:underline"
                            >
                              {isReadMore ? "Read less" : "Read more"}
                              {isReadMore ? (
                                <ChevronUp size={16} />
                              ) : (
                                <ChevronDown size={16} />
                              )}
                            </button>
                          )}
                        </div>
                      </section>
                    );
                  })}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
          </div>
        </>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Main Services Section                                               */
/* ------------------------------------------------------------------ */

export default function ServicesSection({
  services = [],
  heading = "Services offered by Rita's Beauty World",
  description,
}: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState(
    services[0]?.id ?? ""
  );
  const [serviceTrees, setServiceTrees] = useState<Record<string, Service>>({});
  const [loadingServiceId, setLoadingServiceId] = useState<string | null>(null);
  const [treeErrors, setTreeErrors] = useState<Record<string, string>>({});
  const [anchorTarget, setAnchorTarget] = useState<{
    id: string;
    serviceId: string;
    subserviceSlug?: string;
  } | null>(null);
  const [renderedAnchorId, setRenderedAnchorId] = useState<string | null>(null);
  const requestsInFlight = useRef(new Set<string>());

  const activeBaseService =
    services.find((service) => service.id === activeServiceId) ?? services[0];
  const activeService = activeBaseService
    ? serviceTrees[activeBaseService.id] ?? activeBaseService
    : undefined;

  const handleAnchorTargetRendered = useCallback((anchorId: string) => {
    setRenderedAnchorId(anchorId);
  }, []);

  useEffect(() => {
    const applyHashTarget = (anchorId = window.location.hash.slice(1)) => {
      let id: string;

      try {
        id = decodeURIComponent(anchorId);
      } catch {
        return;
      }

      if (!id.startsWith("service-")) return;

      const match = services
        .map((service) => ({
          service,
          prefix: `service-${service.id}`,
        }))
        .find(({ prefix }) => id === prefix || id.startsWith(`${prefix}-`));

      if (!match) return;

      const subserviceSlug = id
        .slice(match.prefix.length)
        .replace(/^-/, "") || undefined;

      setActiveServiceId(match.service.id);
      setAnchorTarget({
        id,
        serviceId: match.service.id,
        subserviceSlug,
      });
    };

    const applyCurrentHashTarget = () => applyHashTarget();

    applyCurrentHashTarget();
    window.addEventListener("hashchange", applyCurrentHashTarget);
    window.addEventListener("popstate", applyCurrentHashTarget);
    const handleServiceAnchorNavigation = (event: Event) => {
      const anchorId = (event as CustomEvent<string>).detail;
      if (typeof anchorId === "string") applyHashTarget(anchorId);
    };
    window.addEventListener(
      SERVICE_ANCHOR_NAVIGATION_EVENT,
      handleServiceAnchorNavigation
    );

    return () => {
      window.removeEventListener("hashchange", applyCurrentHashTarget);
      window.removeEventListener("popstate", applyCurrentHashTarget);
      window.removeEventListener(
        SERVICE_ANCHOR_NAVIGATION_EVENT,
        handleServiceAnchorNavigation
      );
    };
  }, [services]);

  useEffect(() => {
    if (!anchorTarget || renderedAnchorId !== anchorTarget.id) return;

    const headerOffset = 112;
    let animationFrame = 0;
    let attempts = 0;
    let cancelled = false;

    const scrollAndVerify = () => {
      if (cancelled) return;

      const target = document.getElementById(anchorTarget.id);
      if (!target || target.hidden || target.getClientRects().length === 0) return;

      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, targetPosition - headerOffset),
        behavior: "auto",
      });

      animationFrame = requestAnimationFrame(() => {
        if (cancelled) return;

        const currentTarget = document.getElementById(anchorTarget.id);
        if (!currentTarget || currentTarget.getClientRects().length === 0) return;

        const offsetError = Math.abs(
          currentTarget.getBoundingClientRect().top - headerOffset
        );

        if (offsetError > 2 && attempts < 6) {
          attempts += 1;
          scrollAndVerify();
        }
      });
    };

    animationFrame = requestAnimationFrame(scrollAndVerify);

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrame);
    };
  }, [anchorTarget, renderedAnchorId]);

  const loadServiceTree = useCallback(async (service: Service) => {
    // Makeup uses the static content in this component and must never call the API.
    if (service.id === "makeup" || serviceTrees[service.id]) return;

    if (requestsInFlight.current.has(service.id)) {
      setLoadingServiceId(service.id);
      return;
    }

    const endpoint = `${API_BASE_URL}/api/services/${encodeURIComponent(service.id)}/tree`;
    requestsInFlight.current.add(service.id);
    setLoadingServiceId(service.id);
    setTreeErrors((current) => {
      const next = { ...current };
      delete next[service.id];
      return next;
    });

    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      const result = (await response.json()) as ServiceTreeResponse;
      const tree = result.data;

      if (!response.ok || !result.success || !tree || tree.id !== service.id) {
        throw new Error(
          result.message ||
            `Request to ${endpoint} returned an invalid service tree with status ${response.status}.`
        );
      }

      setServiceTrees((current) => ({
        ...current,
        [service.id]: getServiceFromTree(service, tree),
      }));
    } catch (cause) {
      const message =
        cause instanceof Error ? cause.message : `Request to ${endpoint} failed.`;
      console.error(`[Services] ${message}`);
      setTreeErrors((current) => ({ ...current, [service.id]: message }));
    } finally {
      requestsInFlight.current.delete(service.id);
      setLoadingServiceId((current) =>
        current === service.id ? null : current
      );
    }
  }, [serviceTrees]);

  const selectService = (service: Service) => {
    if (service.id !== activeServiceId) {
      setActiveServiceId(service.id);
    }

    if (service.id !== "makeup") {
      void loadServiceTree(service);
    }

    scrollToElementTop("services");
  };

  const introText =
    description ??
    `The main ${services.length || 6} services offered by Rita's Beauty World include expert hair care, rejuvenating skin care, flawless makeup, impeccable nail care, silky-smooth hair removal, and relaxing massage.`;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#fffafa] px-4 pb-8 pt-12 font-sans sm:px-7 sm:pb-10 sm:pt-16 lg:px-10 lg:pb-12"
    >
      <div className="mx-auto max-w-[1280px]">

        {/* Main H1 Heading */}
        <header className="mx-auto max-w-4xl text-center">
          <h2
  id="services-heading"
  className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
>
  {heading}
</h2>

          <div className="mx-auto mt-3 flex w-12 items-center justify-center gap-1">
            <span className="h-[3px] flex-1 rounded-full bg-[#a94c64]" />
            <span className="h-[4px] w-[4px] rounded-full bg-[#a94c64]" />
          </div>

          {/* Introduction */}
          <p className="mx-auto mt-4 max-w-[780px] text-base leading-7 text-black">
            {introText}
          </p>

          <p className="mx-auto mt-3 max-w-[780px] text-base leading-7 text-black">
            The detailed services offered by our beauty parlour and salon
            mentioned in the below list.
          </p>
        </header>

        {/* Empty State */}
        {services.length === 0 && (
          <p className="mt-6 text-center text-base text-gray-500">
            No services are available at the moment.
          </p>
        )}

        {services.length > 0 && (
          <div className="mt-6 grid grid-cols-1 items-start gap-5 md:grid-cols-[210px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-6">

            {/* Main Service Navigation */}
            <nav
              aria-label="Main service categories"
              className="sticky top-[80px] z-30 -mx-4 flex h-fit w-[calc(100%+2rem)] self-start flex-row gap-3 overflow-x-auto bg-[#fffafa] px-4 py-2 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:-mx-7 sm:w-[calc(100%+3.5rem)] sm:px-7 md:static md:z-auto md:mx-0 md:w-auto md:flex-col md:overflow-visible md:bg-transparent md:p-0 md:shadow-none"
            >
              {services.map((service) => {
                const Icon = iconMap[service.icon ?? ""] ?? Sparkles;
                const isActive = activeService?.id === service.id;

                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => selectService(service)}
                    aria-pressed={isActive}
                    className={`group relative flex min-h-[72px] w-[200px] shrink-0 items-center gap-3 rounded-2xl border px-3 py-3 text-left text-base transition-all duration-200 md:w-full ${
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
                      className={`min-w-0 flex-1 text-base font-semibold leading-6 ${
                        isActive ? "text-[#5e1b36]" : "text-[#4c4146]"
                      }`}
                    >
                      {service.name}
                    </span>

                    <ChevronRight
                      size={16}
                      className={`shrink-0 ${
                        isActive ? "text-[#a52e53]" : "text-[#bba9ae]"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* All Service Panels */}
            <div className="min-w-0">
              {services.map((service, index) => (
                <ServicePanel
                  key={service.id}
                  service={serviceTrees[service.id] ?? service}
                  serviceNumber={index + 1}
                  isActive={service.id === activeService?.id}
                  anchorTargetId={
                    anchorTarget?.serviceId === service.id
                      ? anchorTarget.id
                      : undefined
                  }
                  anchorSubserviceSlug={
                    anchorTarget?.serviceId === service.id
                      ? anchorTarget.subserviceSlug
                      : undefined
                  }
                  isLoading={loadingServiceId === service.id}
                  error={treeErrors[service.id]}
                  onRetry={() => void loadServiceTree(service)}
                  onAnchorTargetRendered={handleAnchorTargetRendered}
                />
              ))}
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
