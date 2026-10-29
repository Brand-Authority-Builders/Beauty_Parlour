
"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  CircleHelp,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Plus,
  Minus,
} from "lucide-react";

import type { FAQPageData } from "@/lib/faqs";

type FAQAccordionProps = {
  data: FAQPageData;
};

const categories = [
  { id: "general", label: "General", icon: CircleHelp },
  { id: "services", label: "Services", icon: SprayCan },
  { id: "booking", label: "Booking & Payment", icon: CalendarDays },
  { id: "policies", label: "Policies", icon: ShieldCheck },
] as const;

type CategoryId = (typeof categories)[number]["id"];

export default function FAQAccordion({ data }: FAQAccordionProps) {
  const [activeCategory, setActiveCategory] =
    useState<CategoryId>("general");

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const currentCategory = data.categories.find(
    (category) => category.id === activeCategory
  );

  const currentFAQs = currentCategory?.faqs ?? [];

  function changeCategory(category: CategoryId) {
    setActiveCategory(category);
    setOpenIndex(0);
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden bg-[#fff8f7] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-15"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Soft overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#fffafa]/90 via-[#fff8f8]/95 to-[#fff5f5]/90"
      />

      {/* Subtle floral accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -left-5 -z-10 select-none font-serif text-[120px] leading-none text-[#f8a5b7]/25 sm:text-[160px]"
      >
        ❀
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-5 -right-5 -z-10 select-none font-serif text-[120px] leading-none text-[#f8a5b7]/25 sm:text-[160px]"
      >
        ❀
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <header className="mx-auto max-w-4xl text-center">
          {/* <div
            aria-hidden="true"
            className="mb-3 flex items-center justify-center gap-2 text-xl text-[#fb6688]"
          >
            <span className="text-xs">•</span>
            <span>❧</span>
            <Sparkles className="h-5 w-5" strokeWidth={1.4} />
            <span>❧</span>
            <span className="text-xs">•</span>
          </div> */}

          <h2
            id="faq-heading"
            className="mx-auto max-w-[780px] text-3xl font-bold leading-[1.15] tracking-tight text-[#4d1130] sm:text-4xl lg:text-[44px]"
          >
            Frequently Asked Questions
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-[#a94c64]"
          />

          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-[#4d1130] sm:text-lg sm:leading-8">
            {data.description}
          </p>
        </header>

        {/* FAQ panel */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-[#f5d9df] bg-white/90 shadow-sm sm:mt-8">
          
{/* Category tabs */}
<div
  role="tablist"
  aria-label="FAQ categories"
  className="flex overflow-x-auto border-b border-[#f5d9df] scrollbar-thin scrollbar-thumb-[#f3c5d1] scrollbar-track-transparent sm:grid sm:grid-cols-4 sm:overflow-visible"
>
  {categories.map((category) => {
    const Icon = category.icon;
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
        className={`relative flex min-h-[62px] min-w-[145px] shrink-0 items-center justify-center gap-2 border-b border-r border-[#f5d9df] px-3 py-3 text-xs font-semibold transition-colors duration-200 last:border-r-0 sm:min-h-[68px] sm:min-w-0 sm:gap-2.5 sm:px-3 sm:text-sm ${
          isActive
            ? "bg-gradient-to-r from-[#f66e8b] to-[#f35f83] text-white"
            : "bg-white/40 text-[#4d1130] hover:bg-[#fff0f3] hover:text-[#d91f57]"
        }`}
      >
        <Icon
          className={`h-5 w-5 shrink-0 sm:h-6 sm:w-6 ${
            isActive ? "text-white" : "text-[#fb6688]"
          }`}
          strokeWidth={1.7}
        />

        <span className="whitespace-nowrap">{category.label}</span>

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
            className="space-y-2 p-3 sm:p-4"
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
                      ? "border-[#f0cbd5] bg-[#fff5f6]"
                      : "border-[#f4dce1] bg-white/75 hover:bg-[#fff9fa]"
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
                    className="flex w-full items-center gap-3 px-3 py-3 text-left sm:gap-3.5 sm:px-4 sm:py-3.5"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
                        isOpen
                          ? "bg-gradient-to-br from-[#f77b95] to-[#ed547b] text-white"
                          : "bg-[#ffe9ed] text-[#f26383]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={17} strokeWidth={2} />
                      ) : (
                        <Plus size={17} strokeWidth={2} />
                      )}
                    </span>

                    <span
                      className={`flex-1 text-sm font-semibold leading-6 sm:text-base ${
                        isOpen ? "text-[#7b1429]" : "text-[#4d1130]"
                      }`}
                    >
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
                        <p className="text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            {currentFAQs.length === 0 && (
              <p className="py-6 text-center text-sm text-[#4d1130]">
                No FAQs are currently available in this category.
              </p>
            )}
          </div>
        </div>

        
      </div>
    </section>
  );
}
