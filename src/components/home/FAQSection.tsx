
"use client";

import { useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  CircleHelp,
  CreditCard,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Plus,
  Minus,
} from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
};

const categories = [
  { id: "general", label: "General", icon: CircleHelp },
  { id: "services", label: "Services", icon: SprayCan },
  { id: "booking", label: "Booking & Payment", icon: CalendarDays },
  { id: "policies", label: "Policies", icon: ShieldCheck },
] as const;

type CategoryId = (typeof categories)[number]["id"];

const faqData: Record<CategoryId, FAQ[]> = {
  general: [
    {
      question: "What are your salon’s operating hours?",
      answer:
        "Rita’s Beauty World aims to welcome clients from 10:00 AM to 8:00 PM, Monday to Sunday. Please contact us to confirm current operating hours and holiday availability.",
    },
    {
      question: "Do I need to book an appointment in advance?",
      answer:
        "Booking in advance is recommended, especially for bridal makeup, special occasions, and weekend appointments. Walk-ins may be accommodated depending on availability.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "Available payment options can include cash, UPI, and other accepted payment methods. Please contact the salon to confirm which options are currently available.",
    },
    {
      question: "Can I reschedule or cancel my appointment?",
      answer:
        "Please contact the salon as early as possible if you need to change your appointment. Our team can explain the applicable rescheduling and cancellation terms.",
    },
    {
      question: "Are your products safe for all skin and hair types?",
      answer:
        "Our team can help you select suitable products based on your needs and sensitivities. Please tell your beauty professional about any allergies before starting a treatment.",
    },
    {
      question: "Do you offer bridal packages?",
      answer:
        "Bridal makeup and beauty packages can be discussed with our team. Contact the salon to check available packages, inclusions, pricing, and trial appointments.",
    },
    {
      question: "Is there parking available at Rita’s Beauty World?",
      answer:
        "Parking availability depends on the salon location and current arrangements. Please contact us before visiting if you need dedicated parking.",
    },
  ],
  services: [
    {
      question: "What beauty services do you offer?",
      answer:
        "Our service categories include hair care, makeup, skincare, hair removal, nail care, bridal services, and body treatments. Contact us for the current service menu.",
    },
    {
      question: "Do you provide hair spa and hair treatments?",
      answer:
        "Hair treatment options may include hair spa, conditioning, styling, smoothing, and coloring. Our team can help you choose a service appropriate for your hair.",
    },
    {
      question: "Can I book a makeup service for a special event?",
      answer:
        "You can enquire about makeup for weddings, parties, celebrations, and other occasions. Booking ahead helps us check availability and discuss your preferred look.",
    },
    {
      question: "Do you offer skincare and facial treatments?",
      answer:
        "We offer skincare-related service options. Tell our team about your skin type and goals before choosing a treatment, especially if you have sensitive skin.",
    },
    {
      question: "Can I consult a stylist before choosing a service?",
      answer:
        "Yes, you can discuss your desired look, preferences, and concerns with the team before proceeding with a suitable service.",
    },
  ],
  booking: [
    {
      question: "How can I book an appointment?",
      answer:
        "Contact the salon through its available phone, messaging, or online booking channels. Share your preferred service, date, and time so the team can confirm availability.",
    },
    {
      question: "How early should I book bridal makeup?",
      answer:
        "We recommend enquiring as early as possible, particularly during wedding season. Share your event date and requirements so the team can discuss availability.",
    },
    {
      question: "Do I need to pay an advance to confirm a booking?",
      answer:
        "Advance payment requirements may vary by service and appointment. Confirm the amount, payment method, and refund terms with the salon before paying.",
    },
    {
      question: "Will I receive confirmation of my appointment?",
      answer:
        "Please make sure you receive confirmation from the salon, including the appointment date, time, and service, before visiting.",
    },
    {
      question: "Can I change my selected service after booking?",
      answer:
        "Contact the salon before your appointment to request a service change. Changes depend on the time available and the team's schedule.",
    },
  ],
  policies: [
    {
      question: "What is your cancellation policy?",
      answer:
        "Cancellation terms may depend on the service and booking conditions. Please confirm the applicable policy when you make your appointment.",
    },
    {
      question: "What should I do if I have product allergies?",
      answer:
        "Inform your beauty professional before the service and disclose any known allergies or sensitivities. Ask about ingredients and suitability before treatment begins.",
    },
    {
      question: "Do you follow hygiene practices?",
      answer:
        "We aim to maintain a clean and comfortable salon environment. You can ask our team about tool sanitation and the hygiene procedures relevant to your treatment.",
    },
    {
      question: "Can children accompany me to the salon?",
      answer:
        "Please check with the salon before your visit if you plan to bring children, as arrangements may depend on the service and available space.",
    },
    {
      question: "What happens if I arrive late?",
      answer:
        "If you expect to arrive late, please contact the salon as soon as possible. Your appointment may need to be adjusted depending on the schedule.",
    },
  ],
};

export default function FAQSection() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryId>("general");

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const currentFAQs = faqData[activeCategory];

  function changeCategory(category: CategoryId) {
    setActiveCategory(category);
    setOpenIndex(0);
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden bg-[#fff8f7] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
    >
      {/* Background image and soft overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#fffafa]/90 via-[#fff8f8]/95 to-[#fff5f5]/90"
      />

      {/* Decorative floral accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-10 -z-10 select-none font-serif text-[180px] leading-none text-[#f8a5b7]/35 sm:text-[240px]"
      >
        ❀
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-10 -z-10 select-none font-serif text-[180px] leading-none text-[#f8a5b7]/35 sm:text-[240px]"
      >
        ❀
      </div>

      <div className="mx-auto max-w-[1210px]">
        {/* Heading */}
        <header className="mx-auto max-w-4xl text-center">
          <div
            aria-hidden="true"
            className="mb-3 flex items-center justify-center gap-3 text-3xl text-[#fb6688]"
          >
            <span className="text-sm">•</span>
            <span>❧</span>
            <Sparkles className="h-7 w-7" strokeWidth={1.3} />
            <span>❧</span>
            <span className="text-sm">•</span>
          </div>

          <h2
            id="faq-heading"
            className="font-serif text-4xl font-bold leading-tight tracking-tight text-[#57101d] sm:text-5xl lg:text-6xl"
          >
            Frequently Asked Questions
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-[3px] w-16 rounded-full bg-[#fb6688]"
          />

          <p className="mx-auto mt-4 max-w-4xl text-base leading-7 text-[#414154] sm:text-lg sm:leading-8">
            Find answers to the most common questions about our beauty
            services, salon experience, and everything you need to know
            before booking your appointment.
          </p>
        </header>

        {/* FAQ panel */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#f5d9df] bg-white/90 shadow-sm sm:mt-9">
          {/* Category tabs */}
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="grid grid-cols-2 border-b border-[#f5d9df] sm:grid-cols-4"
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
                  className={`relative flex min-h-[76px] items-center justify-center gap-2 border-b border-r border-[#f5d9df] px-3 py-4 text-sm font-semibold transition-colors duration-200 last:border-r-0 sm:min-h-[78px] sm:gap-3 sm:px-4 sm:text-base ${
                    isActive
                      ? "bg-gradient-to-r from-[#f66e8b] to-[#f35f83] text-white"
                      : "bg-white/40 text-[#38384c] hover:bg-[#fff0f3] hover:text-[#d91f57]"
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 shrink-0 sm:h-8 sm:w-8 ${
                      isActive ? "text-white" : "text-[#fb6688]"
                    }`}
                    strokeWidth={1.7}
                  />

                  <span>{category.label}</span>

                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full bg-white"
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
            className="space-y-2 p-3 sm:space-y-2 sm:p-4 lg:p-5"
          >
            {currentFAQs.map((faq, index) => {
              const isOpen = openIndex === index;
              const questionId = `faq-question-${activeCategory}-${index}`;
              const answerId = `faq-answer-${activeCategory}-${index}`;

              return (
                <article
                  key={questionId}
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#f7dfe4] bg-[#fff5f6]"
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
                    className="flex w-full items-center gap-3 px-3 py-4 text-left sm:gap-4 sm:px-5 sm:py-[15px]"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10 ${
                        isOpen
                          ? "bg-gradient-to-br from-[#f77b95] to-[#ed547b] text-white"
                          : "bg-[#ffe9ed] text-[#f26383]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={21} strokeWidth={2} />
                      ) : (
                        <Plus size={21} strokeWidth={2} />
                      )}
                    </span>

                    <span
                      className={`flex-1 text-sm font-semibold leading-6 sm:text-base lg:text-lg ${
                        isOpen ? "text-[#7b1429]" : "text-[#414154]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#fb6688] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      className="px-4 pb-4 pl-[60px] sm:pl-[81px] sm:pr-7 sm:pb-5"
                    >
                      <div className="border-l-2 border-[#fb91a7] pl-4 sm:pl-5">
                        <p className="text-sm leading-7 text-[#414154] sm:text-base sm:leading-8">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Contact prompt */}
        <p className="mt-6 text-center text-sm leading-6 text-[#555064] sm:text-base">
          Still have questions?{" "}
          <a
            href="#contact"
            className="font-semibold text-[#d91f57] underline decoration-[#f5a0b5] underline-offset-4 transition-colors hover:text-[#a70d3d]"
          >
            Get in touch with our team
          </a>
          .
        </p>
      </div>
    </section>
  );
}
