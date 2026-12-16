
// "use client";

// import Link from "next/link";
// import { Suspense, useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import {
//   ChevronDown,
//   ChevronRight,
//   Phone,
//   CalendarDays,
//   Scissors,
//   Menu,
//   X,
// } from "lucide-react";

// type Service = {
//   id: string;
//   page: string[];
//   name: string;
//   icon?: string;
//   title: string;
//   description?: string;
//   items?: string[];
//   image?: string;
//   alt?: string;
// };

// type ServicesResponse = {
//   success: boolean;
//   count: number;
//   data: Service[];
// };

// const API_URL = (
//   process.env.NEXT_PUBLIC_API_URL || ""
// ).replace(/\/+$/, "");

// function createSlug(name: string) {
//   return name
//     .toLowerCase()
//     .trim()
//     .replace(/&/g, "and")
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");
// }

// function getServiceHref(service: Service) {
//   return `/service/${createSlug(service.name)}#service-details`;
// }

// export default function Header() {
//   return (
//     <Suspense
//       fallback={
//         <header className="sticky top-0 z-50 border-b border-[#F0E4E9] bg-white/95 backdrop-blur-md">
//           <div className="mx-auto flex h-[76px] max-w-7xl items-center px-6 lg:px-12">
//             <Link
//               href="/"
//               className="text-2xl font-extrabold tracking-tight text-[#6E2A44]"
//             >
//               Rita&apos;s Beauty World
//             </Link>
//           </div>
//         </header>
//       }
//     >
//       <HeaderContent />
//     </Suspense>
//   );
// }

// function HeaderContent() {
//   const pathname = usePathname();

//   const [servicesOpen, setServicesOpen] = useState(false);
//   const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const [activeServiceId, setActiveServiceId] = useState("");
//   const [mobileActiveServiceId, setMobileActiveServiceId] = useState("");
//   const [allServices, setAllServices] = useState<Service[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);
//   const [retryCount, setRetryCount] = useState(0);

//   const currentServiceSlug = pathname.startsWith("/service/")
//     ? pathname.split("/")[2]
//     : null;

//   const activeService =
//     allServices.find((service) => service.id === activeServiceId) ??
//     allServices[0];

//   useEffect(() => {
//     if (!servicesOpen && !mobileServicesOpen) return;

//     const controller = new AbortController();

//     async function fetchServices() {
//       setLoading(true);
//       setError(false);

//       try {
//         const response = await fetch(`${API_URL}/api/services`, {
//           signal: controller.signal,
//           cache: "no-store",
//         });

//         if (!response.ok) {
//           throw new Error("Unable to load services");
//         }

//         const result: ServicesResponse = await response.json();

//         if (!result.success || !Array.isArray(result.data)) {
//           throw new Error("Invalid services response");
//         }

//         setAllServices(result.data);

//         if (result.data.length > 0) {
//           setActiveServiceId((current) =>
//             result.data.some((service) => service.id === current)
//               ? current
//               : result.data[0].id
//           );

//           setMobileActiveServiceId((current) =>
//             result.data.some((service) => service.id === current)
//               ? current
//               : result.data[0].id
//           );
//         }
//       } catch (err) {
//         if (err instanceof Error && err.name !== "AbortError") {
//           setError(true);
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     }

//     void fetchServices();

//     return () => controller.abort();
//   }, [servicesOpen, mobileServicesOpen, retryCount]);

//   function closeMenus() {
//     setServicesOpen(false);
//     setMobileServicesOpen(false);
//     setMobileMenuOpen(false);
//   }

//   useEffect(() => {
//     closeMenus();
//     // Close dropdowns whenever the route changes.
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [pathname]);

//   function renderSubServices(service: Service, mobile = false) {
//     const items = Array.isArray(service.items) ? service.items : [];

//     return (
//       <div className={mobile ? "px-4 pb-4" : "pl-2"}>
//         <div className="mb-3 flex items-center justify-between border-b border-[#F4E9ED] pb-3">
//           <h4 className="flex items-center gap-2 text-sm font-bold tracking-wide text-[#6E2A44]">
//             <span className="h-2 w-2 rounded-full bg-[#791F44]" />
//             {service.name} Services
//           </h4>

//           <Link
//             href={getServiceHref(service)}
//             onClick={closeMenus}
//             className="text-xs font-semibold text-[#966072] transition hover:text-[#791F44]"
//           >
//             View all
//           </Link>
//         </div>

//         {items.length > 0 ? (
//           <div className="grid grid-cols-1 gap-1 text-sm sm:grid-cols-2">
//             {items.map((item, index) => (
//               <Link
//                 key={`${service.id}-${item}-${index}`}
//                 href={getServiceHref(service)}
//                 onClick={closeMenus}
//                 className="flex items-center gap-2 rounded-xl p-2.5 text-[#3B1C28] transition-colors duration-150 hover:bg-[#FDF2F5] hover:text-[#791F44]"
//               >
//                 <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#791F44]/40" />
//                 <span className="font-medium">{item}</span>
//               </Link>
//             ))}
//           </div>
//         ) : (
//           <div className="rounded-xl bg-[#FAF7F8] p-4">
//             <p className="text-sm leading-6 text-[#966072]">
//               {service.description ||
//                 `Explore our ${service.name.toLowerCase()} services.`}
//             </p>

//             <Link
//               href={getServiceHref(service)}
//               onClick={closeMenus}
//               className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#791F44] hover:underline"
//             >
//               Explore services
//               <ChevronRight size={15} />
//             </Link>
//           </div>
//         )}
//       </div>
//     );
//   }

//   function ServicesLoadingState() {
//     if (loading) {
//       return (
//         <p className="px-5 py-4 text-sm text-[#966072]">
//           Loading services...
//         </p>
//       );
//     }

//     if (error) {
//       return (
//         <div className="px-5 py-4">
//           <p className="text-sm text-[#966072]">
//             Unable to load services.
//           </p>

//           <button
//             type="button"
//             onClick={() => setRetryCount((count) => count + 1)}
//             className="mt-2 text-sm font-semibold text-[#791F44] underline"
//           >
//             Try again
//           </button>
//         </div>
//       );
//     }

//     if (allServices.length === 0) {
//       return (
//         <p className="px-5 py-4 text-sm text-[#966072]">
//           No services available.
//         </p>
//       );
//     }

//     return null;
//   }

//   return (
//     <>
//       <header className="sticky top-0 z-50 w-full border-b border-[#F0E4E9] bg-white/95 shadow-[0_2px_12px_-4px_rgba(110,42,68,0.06)] backdrop-blur-md">
//         <div className="mx-auto flex min-h-[76px] max-w-7xl min-w-0 items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-12">

//           {/* Logo and Brand */}
//           <Link
//             href="/"
//             onClick={closeMenus}
//             aria-label="Rita's Beauty World home"
//             className="group flex shrink-0 flex-col transition-opacity duration-200 hover:opacity-90"
//           >
//             <span className="flex items-center gap-1.5 text-lg font-extrabold leading-tight tracking-tight text-[#6E2A44] sm:gap-2 sm:text-2xl">
//               <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#F6DCE4] bg-[#FDF2F5] text-[#791F44] sm:h-7 sm:w-7">
//                 <Scissors size={14} />
//               </span>
//               Rita&apos;s
//             </span>

//             <span className="ml-7 mt-0.5 text-[8px] font-semibold uppercase tracking-[0.25em] text-[#A2697E] sm:ml-9 sm:text-[10px] sm:tracking-[0.28em]">
//               Beauty World
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav
//             aria-label="Main navigation"
//             className="hidden h-full items-center gap-7 md:flex lg:gap-8"
//           >
//             <div
//               className="relative flex h-full items-center py-2"
//               onMouseEnter={() => setServicesOpen(true)}
//               onMouseLeave={() => setServicesOpen(false)}
//             >
//               <button
//                 type="button"
//                 id="services-menu-btn"
//                 aria-expanded={servicesOpen}
//                 aria-haspopup="true"
//                 onClick={() => setServicesOpen((open) => !open)}
//                 className="flex items-center gap-1.5 text-sm font-semibold text-[#4A2835] transition-colors duration-150 hover:text-[#791F44] focus:outline-none"
//               >
//                 Services

//                 <ChevronDown
//                   size={15}
//                   className={`text-[#791F44] transition-transform duration-200 ${
//                     servicesOpen ? "rotate-180 scale-110" : ""
//                   }`}
//                 />
//               </button>

//               {/* Desktop Mega Menu */}
//               <div
//                 className={`absolute left-1/2 top-full z-50 w-[min(780px,calc(100vw-40px))] -translate-x-1/2 rounded-2xl border border-[#F0E4E9] bg-white p-6 shadow-[0_20px_50px_rgba(110,42,68,0.12)] transition-all duration-200 ${
//                   servicesOpen
//                     ? "visible translate-y-0 opacity-100"
//                     : "invisible pointer-events-none translate-y-2 opacity-0"
//                 }`}
//               >
//                 <div className="grid grid-cols-12 gap-6">
//                   {/* Categories Sidebar */}
//                   <div className="col-span-4 space-y-1.5 border-r border-[#F4E9ED] pr-4">
//                     <div className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-[#A2697E]">
//                       Beauty Services
//                     </div>

//                     {allServices.map((service) => {
//                       const isActive = activeService?.id === service.id;
//                       const isCurrent =
//                         currentServiceSlug === createSlug(service.name);

//                       return (
//                         <button
//                           key={service.id}
//                           type="button"
//                           onMouseEnter={() =>
//                             setActiveServiceId(service.id)
//                           }
//                           onFocus={() => setActiveServiceId(service.id)}
//                           onClick={() => setActiveServiceId(service.id)}
//                           className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition-all duration-150 ${
//                             isActive
//                               ? "border-[#F9DDE5] bg-[#FDF2F5] font-semibold text-[#791F44]"
//                               : isCurrent
//                                 ? "border-transparent bg-[#FDF2F5] font-semibold text-[#791F44]"
//                                 : "border-transparent font-medium text-[#4A2835] hover:bg-[#FDF2F5] hover:text-[#791F44]"
//                           }`}
//                         >
//                           <span>{service.name}</span>
//                           <ChevronRight
//                             size={14}
//                             className={
//                               isActive
//                                 ? "text-[#966072]"
//                                 : "text-[#A2697E]"
//                             }
//                           />
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {/* Sub-services Panel */}
//                   {/* Sub-services Panel */}
// <div className="col-span-8 min-w-0">
//   {loading || error || allServices.length === 0 ? (
//     <ServicesLoadingState />
//   ) : (
//     activeService && renderSubServices(activeService)
//   )}
// </div>

// {/* View All Services */}
// <div className="col-span-12 border-t border-[#F4E9ED] pt-4">
//   <Link
//     href="/"
//     onClick={closeMenus}
//     className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F5] px-5 py-2.5 text-sm font-semibold text-[#791F44] transition-all duration-200 hover:bg-[#F9E6ED] hover:text-[#52102A]"
//   >
//     View All Services
//     <ChevronRight size={16} />
//   </Link>
// </div>
//                 </div>
//               </div>
//             </div>

//             <Link
//               href="/#why-choose-us"
//               onClick={closeMenus}
//               className="text-sm font-semibold text-[#4A2835] transition-colors duration-150 hover:text-[#791F44]"
//             >
//               About Us
//             </Link>

//             <Link
//               href="/#reviews"
//               onClick={closeMenus}
//               className="text-sm font-semibold text-[#4A2835] transition-colors duration-150 hover:text-[#791F44]"
//             >
//               Reviews
//             </Link>
//           </nav>

//           {/* Mobile Services - between Logo and Booking */}
//           <div className="flex flex-1 justify-center max-[390px]:hidden md:hidden">
//             <button
//               type="button"
//               onClick={() => {
//                 setMobileServicesOpen((open) => !open);
//                 setMobileMenuOpen(false);
//               }}
//               aria-expanded={mobileServicesOpen}
//               aria-haspopup="true"
//               className="flex items-center gap-1 rounded-full px-2 py-2 text-xs font-semibold text-[#4A2835] transition-colors hover:bg-[#FDF2F5] hover:text-[#791F44] sm:px-3 sm:text-sm"
//             >
//               Services

//               <ChevronDown
//                 size={14}
//                 className={`text-[#791F44] transition-transform duration-200 ${
//                   mobileServicesOpen ? "rotate-180" : ""
//                 }`}
//               />
//             </button>
//           </div>

//           {/* Desktop Contact and Booking */}
//           <div className="hidden items-center gap-5 lg:flex">
//             <a
//               href="tel:+918839008062"
//               className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#6E2A44] transition-colors duration-150 hover:text-[#791F44]"
//             >
//               <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F6DCE4] bg-[#FDF2F5] text-[#791F44]">
//                 <Phone size={15} />
//               </span>
//               +91 8839008062
//             </a>

//             <div className="relative inline-flex items-center justify-center">
//               <span className="motion-aura pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-[#8E234F] via-[#B83267] to-[#791F44] opacity-75 blur-md transition-all duration-500" />

//               <Link
//                 href="/#appointment"
//                 onClick={closeMenus}
//                 className="group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_4px_18px_rgba(121,31,68,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(121,31,68,0.55)] active:scale-95"
//                 style={{
//                   background:
//                     "linear-gradient(135deg, #8E234F 0%, #6E1A3C 50%, #52102A 100%)",
//                   boxShadow:
//                     "0 4px 18px rgba(121,31,68,0.4), inset 0 0 0 1px rgba(255,215,225,0.25)",
//                 }}
//               >
//                 <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
//                   <span className="motion-sweep absolute inset-0 w-2/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
//                 </span>

//                 <span className="relative z-10 drop-shadow-sm">
//                   Book Appointment
//                 </span>

//                 <ChevronRight
//                   size={15}
//                   className="relative z-10 text-white/80 transition-transform duration-200 group-hover/btn:translate-x-1"
//                 />
//               </Link>
//             </div>
//           </div>

//           {/* Mobile Booking Button */}
//           <Link
//             href="/#appointment"
//             onClick={closeMenus}
//             aria-label="Book Appointment"
//             className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-2.5 text-[10px] font-semibold text-white shadow-[0_4px_14px_rgba(121,31,68,0.24)] transition hover:brightness-110 sm:gap-1.5 sm:px-4 sm:text-sm lg:hidden max-[390px]:px-2"
//             style={{
//               background:
//                 "linear-gradient(135deg, #8E234F 0%, #6E1A3C 50%, #52102A 100%)",
//             }}
//           >
//             <CalendarDays size={13} />
//             <span className="whitespace-nowrap max-[390px]:hidden">Book Appointment</span>
//           </Link>

//           {/* Mobile Hamburger Button */}
//           <button
//             type="button"
//             onClick={() => {
//               setMobileMenuOpen((open) => !open);
//               setMobileServicesOpen(false);
//             }}
//             aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={mobileMenuOpen}
//             className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F0E4E9] bg-white text-[#791F44] transition hover:bg-[#FDF2F5] md:hidden"
//           >
//             {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
//           </button>
//         </div>

//         {/* Mobile Services Dropdown */}
//         {mobileServicesOpen && (
//           <div className="absolute inset-x-0 top-full z-50 max-h-[70vh] overflow-y-auto border-b border-[#F0E4E9] bg-white shadow-[0_12px_25px_rgba(110,42,68,0.12)] md:hidden">
//             {loading || error || allServices.length === 0 ? (
//               <ServicesLoadingState />
//             ) : (
//               <div className="p-3">
//                 {allServices.map((service) => {
//                   const isActive = mobileActiveServiceId === service.id;
//                   const isCurrent =
//                     currentServiceSlug === createSlug(service.name);

//                   return (
//                     <div
//                       key={service.id}
//                       className="overflow-hidden rounded-xl"
//                     >
//                       <button
//                         type="button"
//                         onClick={() =>
//                           setMobileActiveServiceId((current) =>
//                             current === service.id ? "" : service.id
//                           )
//                         }
//                         className={`flex w-full items-center justify-between px-4 py-3.5 text-left text-sm transition ${
//                           isActive || isCurrent
//                             ? "bg-[#FDF2F5] font-semibold text-[#791F44]"
//                             : "text-[#4A2835] hover:bg-[#FAF7F8]"
//                         }`}
//                       >
//                         {service.name}

//                         <ChevronDown
//                           size={16}
//                           className={`transition-transform duration-200 ${
//                             isActive ? "rotate-180" : ""
//                           }`}
//                         />
//                       </button>

//                       {isActive && (
//                         <div className="border-t border-[#F4E9ED] bg-white pt-3">
//                           {renderSubServices(service, true)}
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}

//                 <Link
//                   href="/"
//                   onClick={closeMenus}
//                   className="mt-2 block rounded-xl bg-[#FDF2F5] px-4 py-3 text-sm font-semibold text-[#791F44] transition hover:bg-[#F9E6ED]"
//                 >
//                   View All Services
//                 </Link>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Mobile Hamburger Menu */}
//         {mobileMenuOpen && (
//           <div className="absolute inset-x-0 top-full z-50 border-b border-[#F0E4E9] bg-white px-5 py-5 shadow-[0_12px_25px_rgba(110,42,68,0.12)] md:hidden">
//             <nav
//               aria-label="Mobile menu"
//               className="flex flex-col gap-1"
//             >
//               <button
//                 type="button"
//                 onClick={() => {
//                   setMobileMenuOpen(false);
//                   setMobileServicesOpen(true);
//                 }}
//                 className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold text-[#4A2835] transition hover:bg-[#FDF2F5] hover:text-[#791F44]"
//               >
//                 Services
//                 <ChevronRight size={16} className="ml-auto text-[#A2697E]" />
//               </button>
//               <a
//                 href="tel:+918839008062"
//                 onClick={closeMenus}
//                 className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#4A2835] transition hover:bg-[#FDF2F5] hover:text-[#791F44]"
//               >
//                 <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF2F5] text-[#791F44]">
//                   <Phone size={17} />
//                 </span>
//                 +91 8839008062
//               </a>

//               <Link
//                 href="/#why-choose-us"
//                 onClick={closeMenus}
//                 className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#4A2835] transition hover:bg-[#FDF2F5] hover:text-[#791F44]"
//               >
//                 About Us
//                 <ChevronRight size={16} className="ml-auto text-[#A2697E]" />
//               </Link>

//               <Link
//                 href="/#reviews"
//                 onClick={closeMenus}
//                 className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#4A2835] transition hover:bg-[#FDF2F5] hover:text-[#791F44]"
//               >
//                 Reviews
//                 <ChevronRight size={16} className="ml-auto text-[#A2697E]" />
//               </Link>
//             </nav>
//           </div>
//         )}
//       </header>

//       {/* Header animations */}
//       <style jsx>{`
//         @keyframes auraPulse {
//           0%,
//           100% {
//             opacity: 0.65;
//             transform: scale(0.98);
//           }
//           50% {
//             opacity: 0.95;
//             transform: scale(1.05);
//             filter: blur(10px);
//           }
//         }

//         @keyframes shineSweepContinuous {
//           0% {
//             transform: translateX(-120%) skewX(-20deg);
//           }
//           40%,
//           100% {
//             transform: translateX(220%) skewX(-20deg);
//           }
//         }

//         .motion-aura {
//           animation: auraPulse 3s ease-in-out infinite;
//         }

//         .motion-sweep {
//           animation: shineSweepContinuous 3.2s
//             cubic-bezier(0.4, 0, 0.2, 1) infinite;
//         }
//       `}</style>
//     </>
//   );
// }







"use client";

import Link from "next/link";
import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Phone,
  Menu,
  X,
} from "lucide-react";
import brandLogo from "../../Rita's Beauty World Logo.png";

type Service = {
  id: string;
  page: string[];
  name: string;
  icon?: string;
  title: string;
  description?: string;
  items?: string[];
  image?: string;
  alt?: string;
};

type ServicesResponse = {
  success: boolean;
  count: number;
  data: Service[];
};

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || ""
).replace(/\/+$/, "");

function createSlug(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getServiceHref(service: Service) {
  return `/service/${createSlug(service.name)}#service-details`;
}

export default function Header() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 border-b border-[#F0E4E9] bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex h-[76px] max-w-7xl items-center px-6 lg:px-12">
            <Link
              href="/"
              className="text-2xl font-extrabold tracking-tight text-[#6E2A44]"
            >
              <Image
                src={brandLogo}
                alt="Rita's Beauty World"
                priority
                className="h-12 w-20 object-contain"
              />
            </Link>
          </div>
        </header>
      }
    >
      <HeaderContent />
    </Suspense>
  );
}

function HeaderContent() {
  const pathname = usePathname();

  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeServiceId, setActiveServiceId] = useState("");
  const [mobileActiveServiceId, setMobileActiveServiceId] = useState("");
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const currentServiceSlug = pathname.startsWith("/service/")
    ? pathname.split("/")[2]
    : null;

  const activeService =
    allServices.find((service) => service.id === activeServiceId) ??
    allServices[0];

  useEffect(() => {
    if (!servicesOpen && !(mobileMenuOpen && mobileServicesOpen)) return;

    const controller = new AbortController();

    async function fetchServices() {
      setLoading(true);
      setError(false);

      try {
        const response = await fetch(`${API_URL}/api/services`, {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load services");
        }

        const result: ServicesResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid services response");
        }

        setAllServices(result.data);

        if (result.data.length > 0) {
          setActiveServiceId((current) =>
            result.data.some((service) => service.id === current)
              ? current
              : result.data[0].id
          );

          setMobileActiveServiceId((current) =>
            result.data.some((service) => service.id === current)
              ? current
              : result.data[0].id
          );
        }
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchServices();

    return () => controller.abort();
  }, [servicesOpen, mobileMenuOpen, mobileServicesOpen, retryCount]);

  function closeMenus() {
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    closeMenus();
    // Close dropdowns whenever the route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  function renderSubServices(service: Service, mobile = false) {
    if (service.id === "makeup") {
      return (
        <div className={mobile ? "px-4 pb-4" : "pl-2"}>
          <Link
            href={getServiceHref(service)}
            onClick={closeMenus}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#791F44] hover:underline"
          >
            Explore services
            <ChevronRight size={15} />
          </Link>
        </div>
      );
    }

    const items = Array.isArray(service.items) ? service.items : [];

    return (
      <div className={mobile ? "px-4 pb-4" : "pl-2"}>
        <div className="mb-3 flex items-center justify-between border-b border-[#F4E9ED] pb-3">
          <h4 className="flex items-center gap-2 text-sm font-bold tracking-wide text-[#6E2A44]">
            <span className="h-2 w-2 rounded-full bg-[#791F44]" />
            {service.name} Services
          </h4>

          <Link
            href={getServiceHref(service)}
            onClick={closeMenus}
            className="text-xs font-semibold text-[#966072] transition hover:text-[#791F44]"
          >
            View all
          </Link>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-1 text-sm sm:grid-cols-2">
            {items.map((item, index) => (
              <Link
                key={`${service.id}-${item}-${index}`}
                href={getServiceHref(service)}
                onClick={closeMenus}
                className="flex items-center gap-2 rounded-xl p-2.5 text-[#3B1C28] transition-colors duration-150 hover:bg-[#FDF2F5] hover:text-[#791F44]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#791F44]/40" />
                <span className="font-medium">{item}</span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-[#FAF7F8] p-4">
            <p className="text-sm leading-6 text-[#966072]">
              {service.description ||
                `Explore our ${service.name.toLowerCase()} services.`}
            </p>

            <Link
              href={getServiceHref(service)}
              onClick={closeMenus}
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#791F44] hover:underline"
            >
              Explore services
              <ChevronRight size={15} />
            </Link>
          </div>
        )}
      </div>
    );
  }

  function ServicesLoadingState() {
    if (loading) {
      return (
        <p className="px-5 py-4 text-sm text-[#966072]">
          Loading services...
        </p>
      );
    }

    if (error) {
      return (
        <div className="px-5 py-4">
          <p className="text-sm text-[#966072]">
            Unable to load services.
          </p>

          <button
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
            className="mt-2 text-sm font-semibold text-[#791F44] underline"
          >
            Try again
          </button>
        </div>
      );
    }

    if (allServices.length === 0) {
      return (
        <p className="px-5 py-4 text-sm text-[#966072]">
          No services available.
        </p>
      );
    }

    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#F0E4E9] bg-white/95 shadow-[0_2px_12px_-4px_rgba(110,42,68,0.06)] backdrop-blur-md">
        <div className="relative mx-auto flex min-h-[76px] max-w-7xl min-w-0 items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-12">

          {/* Logo and Brand */}
          <Link
            href="/"
            onClick={closeMenus}
            aria-label="Rita's Beauty World home"
            className="group flex shrink-0 flex-col transition-opacity duration-200 hover:opacity-90"
          >
            <Image
              src={brandLogo}
              alt="Rita's Beauty World"
              priority
              className="h-12 w-20 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center gap-7 md:flex lg:gap-8"
          >
            <div
              className="relative flex h-full items-center py-2"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                id="services-menu-btn"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((open) => !open)}
                className="flex items-center gap-1.5 text-sm font-semibold text-[#4A2835] transition-colors duration-150 hover:text-[#791F44] focus:outline-none"
              >
                Services

                <ChevronDown
                  size={15}
                  className={`text-[#791F44] transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 scale-110" : ""
                  }`}
                />
              </button>

              {/* Desktop Mega Menu */}
              <div
                className={`absolute left-1/2 top-full z-50 w-[min(780px,calc(100vw-40px))] -translate-x-1/2 rounded-2xl border border-[#F0E4E9] bg-white p-6 shadow-[0_20px_50px_rgba(110,42,68,0.12)] transition-all duration-200 ${
                  servicesOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <div className="grid grid-cols-12 gap-6">
                  {/* Categories Sidebar */}
                  <div className="col-span-4 space-y-1.5 border-r border-[#F4E9ED] pr-4">
                    <div className="px-3 pb-2 text-xs font-bold uppercase tracking-wider text-[#A2697E]">
                      Beauty Services
                    </div>

                    {allServices.map((service) => {
                      const isActive = activeService?.id === service.id;
                      const isCurrent =
                        currentServiceSlug === createSlug(service.name);

                      return (
                        <button
                          key={service.id}
                          type="button"
                          onMouseEnter={() =>
                            setActiveServiceId(service.id)
                          }
                          onFocus={() => setActiveServiceId(service.id)}
                          onClick={() => setActiveServiceId(service.id)}
                          className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-sm transition-all duration-150 ${
                            isActive
                              ? "border-[#F9DDE5] bg-[#FDF2F5] font-semibold text-[#791F44]"
                              : isCurrent
                                ? "border-transparent bg-[#FDF2F5] font-semibold text-[#791F44]"
                                : "border-transparent font-medium text-[#4A2835] hover:bg-[#FDF2F5] hover:text-[#791F44]"
                          }`}
                        >
                          <span>{service.name}</span>
                          <ChevronRight
                            size={14}
                            className={
                              isActive
                                ? "text-[#966072]"
                                : "text-[#A2697E]"
                            }
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Sub-services Panel */}
                  {/* Sub-services Panel */}
<div className="col-span-8 min-w-0">
  {loading || error || allServices.length === 0 ? (
    <ServicesLoadingState />
  ) : (
    activeService && renderSubServices(activeService)
  )}
</div>

{/* View All Services */}
<div className="col-span-12 border-t border-[#F4E9ED] pt-4">
  <Link
    href="/"
    onClick={closeMenus}
    className="inline-flex items-center gap-2 rounded-full bg-[#FDF2F5] px-5 py-2.5 text-sm font-semibold text-[#791F44] transition-all duration-200 hover:bg-[#F9E6ED] hover:text-[#52102A]"
  >
    View All Services
    <ChevronRight size={16} />
  </Link>
</div>
                </div>
              </div>
            </div>

            <Link
              href="/#why-choose-us"
              onClick={closeMenus}
              className="text-sm font-semibold text-[#4A2835] transition-colors duration-150 hover:text-[#791F44]"
            >
              About Us
            </Link>

            <Link
              href="/#reviews"
              onClick={closeMenus}
              className="text-sm font-semibold text-[#4A2835] transition-colors duration-150 hover:text-[#791F44]"
            >
              Reviews
            </Link>
          </nav>

          {/* Desktop Contact and Booking */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="tel:+918839008062"
              className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#6E2A44] transition-colors duration-150 hover:text-[#791F44]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F6DCE4] bg-[#FDF2F5] text-[#791F44]">
                <Phone size={15} />
              </span>
              +91 8839008062
            </a>

            <div className="relative inline-flex items-center justify-center">
              <span className="motion-aura pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-[#8E234F] via-[#B83267] to-[#791F44] opacity-75 blur-md transition-all duration-500" />

              <Link
                href="/#appointment"
                onClick={closeMenus}
                className="group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_4px_18px_rgba(121,31,68,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(121,31,68,0.55)] active:scale-95"
                style={{
                  background:
                    "linear-gradient(135deg, #8E234F 0%, #6E1A3C 50%, #52102A 100%)",
                  boxShadow:
                    "0 4px 18px rgba(121,31,68,0.4), inset 0 0 0 1px rgba(255,215,225,0.25)",
                }}
              >
                <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
                  <span className="motion-sweep absolute inset-0 w-2/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                </span>

                <span className="relative z-10 drop-shadow-sm">
                  Book Appointment
                </span>

                <ChevronRight
                  size={15}
                  className="relative z-10 text-white/80 transition-transform duration-200 group-hover/btn:translate-x-1"
                />
              </Link>
            </div>
          </div>

          {/* Mobile Services Dropdown Trigger - between logo and hamburger */}
          <div className="absolute left-1/2 flex -translate-x-1/2 items-center md:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileServicesOpen((open) => !open);
                setMobileMenuOpen(false);
              }}
              aria-expanded={mobileServicesOpen}
              aria-haspopup="true"
              aria-controls="mobile-services-dropdown"
              className="flex items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-[#4A2835] transition-colors hover:bg-[#FDF2F5] hover:text-[#791F44] sm:text-sm"
            >
              Services
              <ChevronDown
                size={14}
                className={`text-[#791F44] transition-transform duration-200 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div
                id="mobile-services-dropdown"
                className="absolute left-1/2 top-full z-50 mt-3 w-[min(340px,calc(100vw-24px))] max-h-[70vh] -translate-x-1/2 overflow-y-auto rounded-2xl border border-[#F0E4E9] bg-white p-3 shadow-[0_12px_25px_rgba(110,42,68,0.12)]"
              >
                {loading || error || allServices.length === 0 ? (
                  <ServicesLoadingState />
                ) : (
                  <div>
                    {allServices.map((service) => {
                      const isActive = mobileActiveServiceId === service.id;
                      const isCurrent =
                        currentServiceSlug === createSlug(service.name);

                      return (
                        <div
                          key={service.id}
                          className="overflow-hidden rounded-xl"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setMobileActiveServiceId((current) =>
                                current === service.id ? "" : service.id
                              )
                            }
                            aria-expanded={isActive}
                            className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition ${
                              isActive || isCurrent
                                ? "bg-[#FDF2F5] font-semibold text-[#791F44]"
                                : "text-[#4A2835] hover:bg-[#FAF7F8]"
                            }`}
                          >
                            {service.name}
                            <ChevronDown
                              size={16}
                              className={`transition-transform duration-200 ${
                                isActive ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {isActive && (
                            <div className="border-t border-[#F4E9ED] bg-white pt-3">
                              {renderSubServices(service, true)}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <Link
                      href="/"
                      onClick={closeMenus}
                      className="mt-2 block rounded-xl bg-[#FDF2F5] px-4 py-3 text-sm font-semibold text-[#791F44] transition hover:bg-[#F9E6ED]"
                    >
                      View All Services
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setMobileServicesOpen(false);
            }}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F0E4E9] bg-white text-[#791F44] transition hover:bg-[#FDF2F5] md:hidden"
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {/* Mobile Hamburger Menu */}
        {mobileMenuOpen && (
          <div className="absolute inset-x-0 top-full z-50 border-b border-[#F0E4E9] bg-white px-5 py-5 shadow-[0_12px_25px_rgba(110,42,68,0.12)] md:hidden">
            <nav
              aria-label="Mobile menu"
              className="flex flex-col gap-1"
            >
              <a
                href="tel:+918839008062"
                onClick={closeMenus}
                className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#4A2835] transition hover:bg-[#FDF2F5] hover:text-[#791F44]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF2F5] text-[#791F44]">
                  <Phone size={17} />
                </span>
                +91 8839008062
              </a>

              <Link
                href="/#why-choose-us"
                onClick={closeMenus}
                className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#4A2835] transition hover:bg-[#FDF2F5] hover:text-[#791F44]"
              >
                About Us
                <ChevronRight size={16} className="ml-auto text-[#A2697E]" />
              </Link>

              <Link
                href="/#reviews"
                onClick={closeMenus}
                className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#4A2835] transition hover:bg-[#FDF2F5] hover:text-[#791F44]"
              >
                Reviews
                <ChevronRight size={16} className="ml-auto text-[#A2697E]" />
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Header animations */}
      <style jsx>{`
        @keyframes auraPulse {
          0%,
          100% {
            opacity: 0.65;
            transform: scale(0.98);
          }
          50% {
            opacity: 0.95;
            transform: scale(1.05);
            filter: blur(10px);
          }
        }

        @keyframes shineSweepContinuous {
          0% {
            transform: translateX(-120%) skewX(-20deg);
          }
          40%,
          100% {
            transform: translateX(220%) skewX(-20deg);
          }
        }

        .motion-aura {
          animation: auraPulse 3s ease-in-out infinite;
        }

        .motion-sweep {
          animation: shineSweepContinuous 3.2s
            cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
    </>
  );
}
