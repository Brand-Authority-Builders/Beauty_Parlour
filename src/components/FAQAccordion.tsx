
// "use client";

// import { useRef, useState } from "react";
// import {
//   CalendarDays,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   CircleHelp,
//   ShieldCheck,
//   SprayCan,
//   Plus,
//   Minus,
// } from "lucide-react";

// import type { FAQPageData } from "@/lib/faqs";

// type FAQAccordionProps = {
//   data: FAQPageData;
// };

// const categories = [
//   { id: "general", label: "General", icon: CircleHelp },
//   { id: "services", label: "Services", icon: SprayCan },
//   { id: "booking", label: "Booking & Payment", icon: CalendarDays },
//   { id: "policies", label: "Policies", icon: ShieldCheck },
// ] as const;

// type CategoryId = (typeof categories)[number]["id"];

// export default function FAQAccordion({ data }: FAQAccordionProps) {
//   const [activeCategory, setActiveCategory] =
//     useState<CategoryId>("general");

//   const [openIndex, setOpenIndex] = useState<number | null>(0);

//   const categorySliderRef = useRef<HTMLDivElement>(null);

//   const currentCategory = data.categories.find(
//     (category) => category.id === activeCategory
//   );

//   const currentFAQs = currentCategory?.faqs ?? [];

//   function changeCategory(category: CategoryId) {
//     setActiveCategory(category);
//     setOpenIndex(0);
//   }

//   function scrollCategories(direction: "left" | "right") {
//     categorySliderRef.current?.scrollBy({
//       left: direction === "left" ? -200 : 200,
//       behavior: "smooth",
//     });
//   }

//   return (
//     <section
//       id="faq"
//       aria-labelledby="faq-heading"
//       className="relative overflow-hidden bg-white px-4 pt-0 pb-10 text-black sm:px-6 sm:pt-0 sm:pb-16 lg:px-12 lg:pt-0 lg:pb-20"
//     >
//       <div className="mx-auto max-w-6xl">
//         {/* Heading */}
//         <header className="mx-auto max-w-4xl pt-4 text-center sm:pt-6">
//          <h2
//   id="faq-heading"
//   className="mx-auto max-w-[780px] px-2 bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:px-0 sm:text-[32px]"
// >
//   Frequently Asked Questions
// </h2>

//           <p className="mx-auto mt-4 max-w-[780px] text-base leading-7 text-black">
//             {data.description}
//           </p>
//         </header>

//         {/* FAQ Panel */}
//         <div className="mt-8 overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
//           {/* Category Slider Controls */}
//           <div className="flex justify-end gap-2 border-b border-pink-100 px-3 py-2">
//             <button
//               type="button"
//               onClick={() => scrollCategories("left")}
//               aria-label="Scroll categories left"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-pink-200 bg-white text-base text-[#d4145a] shadow-sm transition hover:bg-pink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f66e8b]"
//             >
//               <ChevronLeft size={19} />
//             </button>

//             <button
//               type="button"
//               onClick={() => scrollCategories("right")}
//               aria-label="Scroll categories right"
//               className="flex h-9 w-9 items-center justify-center rounded-full border border-pink-200 bg-white text-base text-[#d4145a] shadow-sm transition hover:bg-pink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f66e8b]"
//             >
//               <ChevronRight size={19} />
//             </button>
//           </div>

//           {/* Category Tabs */}
//           <div
//             ref={categorySliderRef}
//             role="tablist"
//             aria-label="FAQ categories"
//             className="flex w-full overflow-x-auto border-b border-pink-100 scrollbar-thin scrollbar-thumb-[#f3c5d1] scrollbar-track-transparent"
//           >
//             {categories.map((category) => {
//               const Icon = category.icon;
//               const isActive = activeCategory === category.id;

//               return (
//                 <button
//                   key={category.id}
//                   id={`faq-tab-${category.id}`}
//                   type="button"
//                   role="tab"
//                   aria-selected={isActive}
//                   aria-controls="faq-tab-panel"
//                   onClick={() => changeCategory(category.id)}
//                   className={`relative flex min-h-[62px] shrink-0 flex-1 items-center justify-center gap-2 border-b border-r border-pink-100 py-3 text-base font-semibold transition-colors duration-200 last:border-r-0 sm:min-h-[68px] sm:gap-2.5 ${
//                     category.id === "booking"
//                       ? "min-w-[240px] px-5 sm:min-w-[230px] sm:px-6"
//                       : "min-w-[180px] px-3 sm:min-w-[145px] sm:px-5"
//                   } ${
//                     isActive
//                       ? "bg-gradient-to-r from-[#d4145a] to-[#8e0754] text-white"
//                       : "bg-white text-black hover:bg-pink-50 hover:text-[#d4145a]"
//                   }`}
//                 >
//                   <Icon
//                     className={`h-5 w-5 shrink-0 sm:h-6 sm:w-6 ${
//                       isActive ? "text-white" : "text-[#d4145a]"
//                     }`}
//                     strokeWidth={1.7}
//                   />

//                   <span className="whitespace-nowrap">
//                     {category.label}
//                   </span>

//                   {isActive && (
//                     <span
//                       aria-hidden="true"
//                       className="absolute bottom-0 left-1/2 h-[3px] w-12 -translate-x-1/2 rounded-full bg-white"
//                     />
//                   )}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Questions */}
//           <div
//             id="faq-tab-panel"
//             role="tabpanel"
//             aria-labelledby={`faq-tab-${activeCategory}`}
//             className="space-y-2 bg-white p-3 sm:p-4"
//           >
//             {currentFAQs.map((faq, index) => {
//               const isOpen = openIndex === index;

//               const questionId =
//                 `faq-question-${activeCategory}-${index}`;

//               const answerId =
//                 `faq-answer-${activeCategory}-${index}`;

//               return (
//                 <article
//                   key={questionId}
//                   className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
//                     isOpen
//                       ? "border-[#e9a3b7] bg-white shadow-sm"
//                       : "border-pink-100 bg-white hover:border-pink-300"
//                   }`}
//                 >
//                   <button
//                     id={questionId}
//                     type="button"
//                     aria-expanded={isOpen}
//                     aria-controls={answerId}
//                     onClick={() =>
//                       setOpenIndex(isOpen ? null : index)
//                     }
//                     className="flex w-full items-center gap-3 px-3 py-3 text-left text-base sm:gap-3.5 sm:px-4 sm:py-3.5"
//                   >
//                     <span
//                       className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
//                         isOpen
//                           ? "bg-gradient-to-br from-[#d4145a] to-[#8e0754] text-white"
//                           : "bg-[#fff0f5] text-[#d4145a]"
//                       }`}
//                     >
//                       {isOpen ? (
//                         <Minus size={17} strokeWidth={2} />
//                       ) : (
//                         <Plus size={17} strokeWidth={2} />
//                       )}
//                     </span>

//                     <span className="flex-1 text-base font-semibold leading-6 text-black">
//                       {faq.question}
//                     </span>

//                     <ChevronDown
//                       className={`h-4 w-4 shrink-0 text-[#a94c64] transition-transform duration-300 ${
//                         isOpen ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>

//                   {/* Answer */}
//                   {isOpen && (
//                     <div
//                       id={answerId}
//                       role="region"
//                       aria-labelledby={questionId}
//                       className="px-3 pb-4 pl-14 sm:pl-[62px] sm:pr-5"
//                     >
//                       <div className="border-l-2 border-[#fb91a7] pl-3.5 sm:pl-4">
//                         <p className="text-base leading-7 text-black">
//                           {faq.answer}
//                         </p>
//                       </div>
//                     </div>
//                   )}
//                 </article>
//               );
//             })}

//             {currentFAQs.length === 0 && (
//               <p className="py-6 text-center text-base text-black">
//                 No FAQs are currently available in this category.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }






"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ShieldCheck,
  SprayCan,
  Plus,
  Minus,
  MapPin,
  Clock,
  Wallet,
} from "lucide-react";

import type { FAQPageData } from "@/lib/faqs";

type FAQAccordionProps = {
  data: FAQPageData;
};

// Dynamically select an icon based on category ID.
// Unknown categories automatically receive the default icon.
function getCategoryIcon(categoryId: string) {
  const id = categoryId.toLowerCase();

  if (id.includes("general")) return CircleHelp;
  if (id.includes("location")) return MapPin;
  if (id.includes("opening") || id.includes("hour")) return Clock;
  if (id.includes("pricing") || id.includes("payment")) return Wallet;
  if (id.includes("appointment") || id.includes("booking")) {
    return CalendarDays;
  }
  if (id.includes("service")) return SprayCan;
  if (id.includes("polic")) return ShieldCheck;

  return CircleHelp;
}

export default function FAQAccordion({ data }: FAQAccordionProps) {
  const [activeCategory, setActiveCategory] = useState<string>(
    data.categories?.[0]?.id ?? ""
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categorySliderRef = useRef<HTMLDivElement>(null);

  // Keep the active category valid when API data changes.
  useEffect(() => {
    const categories = data.categories ?? [];

    if (categories.length === 0) {
      setActiveCategory("");
      setOpenIndex(null);
      return;
    }

    const activeCategoryExists = categories.some(
      (category) => category.id === activeCategory
    );

    if (!activeCategoryExists) {
      setActiveCategory(categories[0].id);
      setOpenIndex(0);
    }
  }, [data.categories, activeCategory]);

  // Get the selected category directly from DynamoDB API data.
  const currentCategory = data.categories?.find(
    (category) => category.id === activeCategory
  );

  const currentFAQs = currentCategory?.faqs ?? [];

  // Change category.
  function changeCategory(categoryId: string) {
    setActiveCategory(categoryId);
    setOpenIndex(0);
  }

  // Scroll category slider.
  function scrollCategories(direction: "left" | "right") {
    categorySliderRef.current?.scrollBy({
      left: direction === "left" ? -200 : 200,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-white px-4 pt-0 pb-10 text-black sm:px-6 sm:pt-0 sm:pb-16 lg:px-12 lg:pt-0 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <header className="mx-auto max-w-4xl pt-4 text-center sm:pt-6">
          <h2
            id="faq-heading"
            className="mx-auto max-w-[780px] px-2 bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:px-0 sm:text-[32px]"
          >
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-[780px] text-base leading-7 text-black">
            {data.description}
          </p>
        </header>

        {/* FAQ Panel */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">

          {/* Category Slider Controls */}
          <div className="flex justify-end gap-2 border-b border-pink-100 px-3 py-2">
            <button
              type="button"
              onClick={() => scrollCategories("left")}
              aria-label="Scroll categories left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-pink-200 bg-white text-base text-[#d4145a] shadow-sm transition hover:bg-pink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f66e8b]"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              onClick={() => scrollCategories("right")}
              aria-label="Scroll categories right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-pink-200 bg-white text-base text-[#d4145a] shadow-sm transition hover:bg-pink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f66e8b]"
            >
              <ChevronRight size={19} />
            </button>
          </div>

          {/* Category Tabs - Dynamically Generated */}
          <div
            ref={categorySliderRef}
            role="tablist"
            aria-label="FAQ categories"
            className="flex w-full overflow-x-auto border-b border-pink-100 scrollbar-thin scrollbar-thumb-[#f3c5d1] scrollbar-track-transparent"
          >
            {(data.categories ?? []).map((category) => {
              const Icon = getCategoryIcon(category.id);
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  id={`faq-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="faq-tab-panel"
                  onClick={() => changeCategory(category.id)}
                  className={`relative flex min-h-[62px] shrink-0 flex-1 items-center justify-center gap-2 border-b border-r border-pink-100 px-5 py-3 text-base font-semibold transition-colors duration-200 last:border-r-0 sm:min-h-[68px] sm:gap-2.5 sm:px-6 ${
                    isActive
                      ? "bg-gradient-to-r from-[#d4145a] to-[#8e0754] text-white"
                      : "bg-white text-black hover:bg-pink-50 hover:text-[#d4145a]"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 sm:h-6 sm:w-6 ${
                      isActive ? "text-white" : "text-[#d4145a]"
                    }`}
                    strokeWidth={1.7}
                  />

                  <span className="whitespace-nowrap">
                    {category.label}
                  </span>

                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-1/2 h-[3px] w-12 -translate-x-1/2 rounded-full bg-white"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Questions */}
          <div
            id="faq-tab-panel"
            role="tabpanel"
            aria-labelledby={`faq-tab-${activeCategory}`}
            className="space-y-2 bg-white p-3 sm:p-4"
          >
            {currentFAQs.map((faq, index) => {
              const isOpen = openIndex === index;

              const questionId =
                `faq-question-${activeCategory}-${index}`;

              const answerId =
                `faq-answer-${activeCategory}-${index}`;

              return (
                <article
                  key={questionId}
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#e9a3b7] bg-white shadow-sm"
                      : "border-pink-100 bg-white hover:border-pink-300"
                  }`}
                >
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="flex w-full items-center gap-3 px-3 py-3 text-left text-base sm:gap-3.5 sm:px-4 sm:py-3.5"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
                        isOpen
                          ? "bg-gradient-to-br from-[#d4145a] to-[#8e0754] text-white"
                          : "bg-[#fff0f5] text-[#d4145a]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={17} strokeWidth={2} />
                      ) : (
                        <Plus size={17} strokeWidth={2} />
                      )}
                    </span>

                    <span className="flex-1 text-base font-semibold leading-6 text-black">
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#a94c64] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Answer */}
                  {isOpen && (
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      className="px-3 pb-4 pl-14 sm:pl-[62px] sm:pr-5"
                    >
                      <div className="border-l-2 border-[#fb91a7] pl-3.5 sm:pl-4">
                        <p className="text-base leading-7 text-black">
                          {faq.answer || ""}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            {currentFAQs.length === 0 && (
              <p className="py-6 text-center text-base text-black">
                No FAQs are currently available in this category.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
