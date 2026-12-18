
// "use client";

// import { useRef } from "react";
// import {
//   UsersRound,
//   Heart,
//   Star,
//   Sparkles,
//   Scissors,
//   Hand,
//   UserRound,
//   Info,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// import type { SalonHighlightsData } from "@/lib/salonHighlights";

// type Props = {
//   data: SalonHighlightsData;
// };

// const iconMap = {
//   UsersRound,
//   Heart,
//   Star,
//   Sparkles,
//   Scissors,
//   Hand,
//   UserRound,
// };

// export default function SalonHighlightsContent({ data }: Props) {
//   const teamSliderRef = useRef<HTMLDivElement>(null);
//   const isDragging = useRef(false);
//   const dragStartX = useRef(0);
//   const dragStartScrollLeft = useRef(0);

//   const scrollTeam = (direction: "left" | "right") => {
//     const container = teamSliderRef.current;
//     if (!container) return;

//     const firstCard = container.firstElementChild as HTMLElement | null;
//     if (!firstCard) return;

//     const gap =
//       parseFloat(
//         window.getComputedStyle(
//           container.firstElementChild?.parentElement ?? container
//         ).columnGap
//       ) || 20;

//     const distance = firstCard.offsetWidth + gap;

//     container.scrollBy({
//       left: direction === "left" ? -distance : distance,
//       behavior: "smooth",
//     });
//   };

//   const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (e.button !== 0 || !teamSliderRef.current) return;

//     isDragging.current = true;
//     dragStartX.current = e.pageX;
//     dragStartScrollLeft.current = teamSliderRef.current.scrollLeft;
//   };

//   const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (!isDragging.current || !teamSliderRef.current) return;

//     e.preventDefault();

//     const distance = e.pageX - dragStartX.current;
//     teamSliderRef.current.scrollLeft =
//       dragStartScrollLeft.current - distance;
//   };

//   const stopDragging = () => {
//     isDragging.current = false;
//   };

//   return (
//     <section className="bg-white px-4 pb-10 pt-12 text-black sm:px-6 sm:pb-16 sm:pt-16 lg:px-12 lg:pb-20">
//       <div className="mx-auto max-w-7xl">
//         {/* Main Heading */}
//         <div className="mx-auto mb-16 max-w-5xl text-center sm:mb-20">
//           <h2 className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]">
//   {data.headingFirstLine} {data.headingSecondLine}
// </h2>

//           {data.tagline && (
//             <p className="mx-auto mt-6 max-w-[780px] text-base font-semibold leading-relaxed text-black">
//               {data.tagline}
//             </p>
//           )}

//           {data.description && (
//             <p className="mx-auto mt-6 max-w-[780px] text-base leading-7 text-black">
//               {data.description}
//             </p>
//           )}
//         </div>

//         {/* Employee Slider */}
//         {data.team?.length > 0 && (
//           <div className="mb-20">
//             <div className="mb-8 text-center">
//               <h2 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]">
//                 Team
//               </h2>

              
//             </div>

//             {/* Slider Arrows */}
//             {data.team.length > 1 && (
//               <div className="mb-5 flex items-center justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => scrollTeam("left")}
//                   aria-label="Previous team members"
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-base text-[#c2185b] shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] sm:h-11 sm:w-11"
//                 >
//                   <ChevronLeft className="h-5 w-5" />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => scrollTeam("right")}
//                   aria-label="Next team members"
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-base text-[#c2185b] shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] sm:h-11 sm:w-11"
//                 >
//                   <ChevronRight className="h-5 w-5" />
//                 </button>
//               </div>
//             )}

//             {/* Scrollable Track */}
//             <div
//               ref={teamSliderRef}
//               tabIndex={0}
//               aria-label="Salon team members"
//               onMouseDown={handleMouseDown}
//               onMouseMove={handleMouseMove}
//               onMouseUp={stopDragging}
//               onMouseLeave={stopDragging}
//               onDragStart={(e) => e.preventDefault()}
//               className={`overflow-x-auto overscroll-x-contain pb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 ${
//                 isDragging.current ? "cursor-grabbing" : "cursor-grab"
//               }`}
//               style={{
//                 scrollbarWidth: "auto",
//                 scrollbarColor: "#ec4899 #fce7f3",
//               }}
//             >
//               <div
//                 className={`flex w-max min-w-full snap-x snap-mandatory gap-5 px-1 ${
//                   data.team.length <= 1 ? "justify-center" : "justify-start"
//                 }`}
//               >
//                 {data.team.map((member, index) => (
//                   <article
//                     key={`${member.name}-${index}`}
//                     className="group relative w-[250px] shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[280px]"
//                   >
//                     {/* Employee Image */}
//                     <div className="relative h-[330px] overflow-hidden bg-pink-50">
//                       {member.image ? (
//                         <img
//                           src={member.image}
//                           alt={member.name}
//                           loading="lazy"
//                           draggable={false}
//                           className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                         />
//                       ) : (
//                         <div className="flex h-full w-full items-center justify-center">
//                           <UserRound
//                             size={72}
//                             className="text-pink-400"
//                           />
//                         </div>
//                       )}

//                       {/* Employee Information Overlay */}
//                       <div className="absolute inset-0 flex flex-col justify-end overflow-y-auto bg-gradient-to-t from-black/95 via-black/65 to-black/10 p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
//                         <h3 className="text-[22px] font-bold text-white sm:text-2xl">
//                           {member.name}
//                         </h3>

//                         {member.role && (
//                           <p className="mt-1 text-base font-semibold text-pink-200">
//                             {member.role}
//                           </p>
//                         )}

//                         {member.experience && (
//                           <p className="mt-3 text-base leading-6 text-white">
//                             {member.experience}
//                           </p>
//                         )}

//                         {member.specialty && (
//                           <p className="mt-2 text-base leading-6 text-white">
//                             <span className="font-semibold">
//                               Specialty:{" "}
//                             </span>
//                             {member.specialty}
//                           </p>
//                         )}

//                         {member.passion && (
//                           <p className="mt-2 text-base leading-6 text-gray-200">
//                             {member.passion}
//                           </p>
//                         )}
//                       </div>
//                     </div>

//                     {/* Always Visible Employee Name */}
//                     <div className="min-h-[88px] p-4 text-center">
//                       <h4 className="text-xl font-semibold text-black">
//                         {member.name}
//                       </h4>

//                       {member.role && (
//                         <p className="mt-1 text-base text-black">
//                           {member.role}
//                         </p>
//                       )}
//                     </div>
//                   </article>
//                 ))}
//               </div>
//             </div>

            
//           </div>
//         )}

//         {/* Statistics */}
//         {data.statistics?.length > 0 && (
//           <div>
//             <div className="mb-9 text-center">
//               <h2 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]">
//                 Achievements
//               </h2>

              
//             </div>

//             <div className="mx-auto grid max-w-[920px] grid-cols-1 items-start gap-2 sm:grid-cols-2 lg:grid-cols-4">
//               {data.statistics.map((stat, index) => {
//                 const Icon =
//                   iconMap[stat.icon as keyof typeof iconMap] ?? Sparkles;

//                 return (
//                   <article
//                     key={`${stat.label}-${index}`}
//                     className="relative rounded-xl border border-pink-100 bg-white p-3 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-lg"
//                   >
//                     {/* Info Button */}
//                     {stat.description && (
//                       <div className="group absolute right-2 top-2 z-20">
//                         <button
//                           type="button"
//                           aria-label={`More information about ${stat.label}`}
//                           className="inline-flex h-7 w-7 items-center justify-center rounded-full text-base text-gray-500 transition hover:bg-pink-100 hover:text-pink-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
//                         >
//                           <Info size={17} />
//                         </button>

//                         {/* Tooltip */}
//                         <div
//                           role="tooltip"
//                           className="pointer-events-none invisible absolute bottom-full right-0 z-30 mb-2 w-60 rounded-xl bg-gray-900 p-4 text-left text-base font-normal leading-6 text-white opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
//                         >
//                           {stat.description}
//                         </div>
//                       </div>
//                     )}

//                     {/* Achievement Icon */}
//                     <div className="mb-1 flex justify-center">
//                       <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600">
//                         <Icon size={20} />
//                       </div>
//                     </div>

//                     {/* Statistic Value */}
//                     <p className="text-xl font-bold text-black sm:text-2xl">
//                       {stat.value}
//                     </p>

//                     {/* Statistic Label */}
//                     <p className="mt-0.5 text-sm font-medium leading-5 text-black">
//                       {stat.label}
//                     </p>
//                   </article>
//                 );
//               })}
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }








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

// Employee images stored in public/employee
const employeeImages = [
  "/employee/Rita_Singh_Owner.jpg",
  "/employee/01_headshot.jpg",
  "/employee/02_headshot.jpg",
  "/employee/03_headshot.jpg",
  "/employee/05_headshot.jpg",
  "/employee/06_headshot.jpg",
  "/employee/07_headshot.jpg",
  "/employee/08_headshot.jpg",
];

export default function SalonHighlightsContent({ data }: Props) {
  const teamSliderRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);

  const scrollTeam = (direction: "left" | "right") => {
    const container = teamSliderRef.current;
    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const track = firstCard.parentElement;

    const gap = track
      ? parseFloat(window.getComputedStyle(track).columnGap) || 20
      : 20;

    const distance = firstCard.offsetWidth + gap;

    container.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !teamSliderRef.current) return;

    isDragging.current = true;
    dragStartX.current = e.pageX;
    dragStartScrollLeft.current = teamSliderRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current || !teamSliderRef.current) return;

    e.preventDefault();

    const distance = e.pageX - dragStartX.current;

    teamSliderRef.current.scrollLeft =
      dragStartScrollLeft.current - distance;
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  return (
    <section className="bg-white px-4 pb-10 pt-12 text-black sm:px-6 sm:pb-16 sm:pt-16 lg:px-12 lg:pb-20">
      <div className="mx-auto max-w-7xl">

        {/* Main Heading */}
        <div className="mx-auto mb-16 max-w-5xl text-center sm:mb-20">
          <h2 className="mx-auto max-w-[780px] bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]">
            {data.headingFirstLine} {data.headingSecondLine}
          </h2>

          {data.tagline && (
            <p className="mx-auto mt-6 max-w-[780px] text-base font-semibold leading-relaxed text-black">
              {data.tagline}
            </p>
          )}

          {data.description && (
            <p className="mx-auto mt-6 max-w-[780px] text-base leading-7 text-black">
              {data.description}
            </p>
          )}
        </div>

        {/* Employee Slider */}
        {employeeImages.length > 0 && (
          <div className="mb-20">

            <div className="mb-8 text-center">
              <h2 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]">
                Team
              </h2>
            </div>

            {/* Slider Arrows */}
            {employeeImages.length > 1 && (
              <div className="mb-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => scrollTeam("left")}
                  aria-label="Previous team members"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-base text-[#c2185b] shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTeam("right")}
                  aria-label="Next team members"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-base text-[#c2185b] shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}

            {/* Horizontal Scrollable Track */}
            <div
              ref={teamSliderRef}
              tabIndex={0}
              aria-label="Salon team members"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={stopDragging}
              onMouseLeave={stopDragging}
              onDragStart={(e) => e.preventDefault()}
              className={`overflow-x-auto overflow-y-hidden overscroll-x-contain pb-6 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 ${
                isDragging.current ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{
                scrollbarWidth: "auto",
                scrollbarColor: "#ec4899 #fce7f3",
                WebkitOverflowScrolling: "touch",
              }}
            >
              <div className="flex w-max min-w-full snap-x snap-mandatory items-start justify-start gap-5 px-1">

                {employeeImages.map((image, index) => (
                  <article
                    key={image}
                    className={`shrink-0 snap-start overflow-hidden rounded-2xl bg-white shadow-md ${
                      index === 0
                        ? "w-[250px] sm:w-[280px]"
                        : "w-[250px] sm:w-[280px]"
                    }`}
                  >
                    {/* Employee Image */}
                    <div className="relative h-[330px] overflow-hidden bg-pink-50">
                      <img
                        src={image}
                        alt={index === 0 ? "Rita Singh, Owner" : "Salon team member"}
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Only Rita's Name and Designation */}
                    {index === 0 && (
                      <div className="min-h-[88px] p-4 text-center">
                        <h4 className="text-xl font-semibold text-black">
                          Rita Singh
                        </h4>

                        <p className="mt-1 text-base text-black">
                          Owner
                        </p>
                      </div>
                    )}
                  </article>
                ))}

              </div>
            </div>
          </div>
        )}

        {/* Statistics */}
        {data.statistics?.length > 0 && (
          <div>
            <div className="mb-9 text-center">
              <h2 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]">
                Achievements
              </h2>
            </div>

            <div className="mx-auto grid max-w-[920px] grid-cols-1 items-start gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {data.statistics.map((stat, index) => {
                const Icon =
                  iconMap[stat.icon as keyof typeof iconMap] ?? Sparkles;

                return (
                  <article
                    key={`${stat.label}-${index}`}
                    className="relative rounded-xl border border-pink-100 bg-white p-3 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-lg"
                  >
                    {/* Info Button */}
                    {stat.description && (
                      <div className="group absolute right-2 top-2 z-20">
                        <button
                          type="button"
                          aria-label={`More information about ${stat.label}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-base text-gray-500 transition hover:bg-pink-100 hover:text-pink-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
                        >
                          <Info size={17} />
                        </button>

                        {/* Tooltip */}
                        <div
                          role="tooltip"
                          className="pointer-events-none invisible absolute bottom-full right-0 z-30 mb-2 w-60 rounded-xl bg-gray-900 p-4 text-left text-base font-normal leading-6 text-white opacity-0 shadow-xl transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                        >
                          {stat.description}
                        </div>
                      </div>
                    )}

                    {/* Achievement Icon */}
                    <div className="mb-1 flex justify-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                        <Icon size={20} />
                      </div>
                    </div>

                    {/* Statistic Value */}
                    <p className="text-xl font-bold text-black sm:text-2xl">
                      {stat.value}
                    </p>

                    {/* Statistic Label */}
                    <p className="mt-0.5 text-sm font-medium leading-5 text-black">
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
