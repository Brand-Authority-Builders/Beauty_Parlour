"use client";

import { useState } from "react";

const faqCategories = [
  { id: "general", label: "General", icon: "ⓘ" },
  { id: "services", label: "Services", icon: "✂" },
  { id: "booking", label: "Booking & Payment", icon: "▦" },
  { id: "policies", label: "Policies", icon: "♢" },
] as const;

type CategoryId = (typeof faqCategories)[number]["id"];

const faqData: Record<
  CategoryId,
  { question: string; answer: string }[]
> = {
  general: [
    {
      question: "What are your salon’s operating hours?",
      answer:
        "Rita’s Beauty World is open from 10:00 AM to 8:00 PM, Monday to Sunday. We are open all 7 days a week, including festivals and holidays, to serve you better.",
    },
    {
      question: "Do I need to book an appointment in advance?",
      answer:
        "Advance booking is recommended, especially on weekends and during festive seasons. Contact the salon to check availability for your preferred date and time.",
    },
    {
      question: "What hair services do you offer at Rita’s Beauty World?",
      answer:
        "Our hair services include haircuts, styling, hair spa, conditioning, smoothing, keratin treatments, hair coloring, highlights, scalp care, hair treatments, extensions, and bridal hairstyling.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "Please contact the salon to confirm currently accepted payment methods, including cash, UPI, cards, or other digital payment options.",
    },
    {
      question: "Can I reschedule or cancel my appointment?",
      answer:
        "Please contact the salon as early as possible if you need to change or cancel your appointment. Ask our team about the applicable cancellation and rescheduling policy.",
    },
    {
      question: "Are your hair products safe and suitable for all hair types?",
      answer:
        "Product suitability depends on your hair type, scalp condition, and the service you choose. Tell your stylist about any sensitivities or allergies before starting a treatment.",
    },
    {
      question: "Do you offer bridal and party hairstyle services?",
      answer:
        "Bridal and party hairstyling can be discussed with our team. Contact the salon to confirm available styles, trial appointments, packages, and booking availability.",
    },
    {
      question: "Is there parking available at Rita’s Beauty World?",
      answer:
        "Please contact the salon directly to confirm the availability of parking and nearby parking options before your visit.",
    },
  ],
  services: [
    {
      question: "Which haircut should I choose for my face shape?",
      answer:
        "Our stylists can discuss your face shape, hair texture, lifestyle, and preferred look to help you choose a suitable haircut.",
    },
    {
      question: "Do you offer hair spa and conditioning treatments?",
      answer:
        "Hair spa and conditioning options can help care for dry or difficult-to-manage hair. Ask our team which treatments are currently available for your needs.",
    },
    {
      question: "Do you provide hair coloring and highlights?",
      answer:
        "Ask our stylists about available coloring options, root touch-ups, highlights, and suitable shades for your hair.",
    },
    {
      question: "How do I choose between keratin and smoothening?",
      answer:
        "These treatments can differ in their results, ingredients, and aftercare requirements. Discuss your hair history and expectations with a stylist before deciding.",
    },
    {
      question: "Do you offer bridal hairstyling?",
      answer:
        "Contact the salon to discuss bridal hairstyles, pre-wedding trials, occasion styling, and availability for your event date.",
    },
  ],
  booking: [
    {
      question: "How can I book an appointment?",
      answer:
        "Contact Rita’s Beauty World directly to confirm the available booking method, appointment slots, and the service you want.",
    },
    {
      question: "Can I request a particular hairstylist?",
      answer:
        "You can ask for your preferred stylist when making an appointment. Availability will depend on the salon’s schedule.",
    },
    {
      question: "How much do hair services cost?",
      answer:
        "Prices can vary depending on hair length, treatment, products, and styling requirements. Contact the salon for current prices before booking.",
    },
    {
      question: "Do I need to pay an advance booking fee?",
      answer:
        "Advance payment requirements may vary by service or appointment. Confirm any deposit and payment terms with the salon when booking.",
    },
  ],
  policies: [
    {
      question: "What is your cancellation policy?",
      answer:
        "Please confirm the salon’s current cancellation policy when booking, including any notice period or deposit conditions.",
    },
    {
      question: "What happens if I arrive late?",
      answer:
        "If you expect to be late, contact the salon as soon as possible. Your appointment may need to be adjusted depending on the schedule.",
    },
    {
      question: "Should I mention allergies before a hair treatment?",
      answer:
        "Yes. Always inform your stylist about allergies, sensitivities, and previous chemical treatments before a service. Ask about a patch test when appropriate.",
    },
    {
      question: "Can service recommendations differ from person to person?",
      answer:
        "Yes. Hair texture, condition, previous treatments, and personal preferences can affect which services are suitable for you.",
    },
  ],
};

export default function MakeupFAQSection() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryId>("general");
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const questions = faqData[activeCategory];

  function changeCategory(category: CategoryId) {
    setActiveCategory(category);
    setOpenQuestion(0);
  }

  return (
    <section className="relative isolate overflow-hidden bg-[#fff7f7] px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
      {/* Decorative salon background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-cover bg-center opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#fff7f7]/75"
      />

      <div className="relative mx-auto max-w-[1200px]">
        {/* Heading */}
        <header className="mb-8 text-center">
          <div
            aria-hidden="true"
            className="mb-3 flex items-center justify-center gap-3 text-2xl text-[#ed4774]"
          >
            <span className="h-px w-10 bg-[#ed4774]" />
            ❧ ❀ ❧
            <span className="h-px w-10 bg-[#ed4774]" />
          </div>

          <h2 className="font-serif text-3xl font-bold leading-tight text-[#571c24] sm:text-4xl md:text-5xl">
            FAQ's about Makeup Salon in Raipur
          </h2>

          <div
            aria-hidden="true"
            className="mt-3 text-xl text-[#ed4774]"
          >
            ── ❀ ──
          </div>

          <p className="mx-auto mt-4 max-w-4xl text-base leading-7 text-[#292633] sm:text-lg">
            Find answers to the most common questions about our hair services,
            salon experience, and everything you need to know before booking
            your appointment.
          </p>
        </header>

        {/* Category tabs */}
        <div
          role="tablist"
          aria-label="FAQ categories"
          className="grid grid-cols-2 overflow-hidden rounded-t-2xl border border-[#f3d7de] bg-white/85 md:grid-cols-4"
        >
          {faqCategories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                id={`faq-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="hair-faq-panel"
                onClick={() => changeCategory(category.id)}
                className={`relative flex min-h-[76px] items-center justify-center gap-3 border-b border-[#f3d7de] px-3 py-4 text-sm font-semibold transition-colors sm:text-base md:border-b-0 md:border-r md:last:border-r-0 ${
                  isActive
                    ? "bg-[#fff0f3] text-[#e21f53] md:after:absolute md:after:bottom-0 md:after:left-[18%] md:after:right-[18%] md:after:h-[4px] md:after:rounded-t-full md:after:bg-[#e21f53]"
                    : "text-[#24212a] hover:bg-[#fff7f8] hover:text-[#e21f53]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="text-2xl sm:text-3xl"
                >
                  {category.icon}
                </span>
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Questions panel */}
        <div
          id="hair-faq-panel"
          role="tabpanel"
          aria-labelledby={`faq-tab-${activeCategory}`}
          className="rounded-b-2xl border-x border-b border-[#f3d7de] bg-white/90 p-3 sm:p-5"
        >
          <div className="space-y-2">
            {questions.map((faq, index) => {
              const isOpen = openQuestion === index;
              const answerId = `faq-answer-${activeCategory}-${index}`;

              return (
                <article
                  key={`${activeCategory}-${faq.question}`}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#f5d4dc] bg-[#fffafa]"
                      : "border-[#f5e1e5] bg-white/75 hover:bg-[#fffafa]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                    className="flex min-h-[58px] w-full items-center gap-4 px-4 py-3 text-left sm:px-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-2xl font-medium ${
                        isOpen
                          ? "bg-[#e82b5d] text-white"
                          : "bg-[#ffe0e7] text-[#d92557]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>

                    <span className="flex-1 text-sm font-semibold leading-6 text-[#42181d] sm:text-lg">
                      {faq.question}
                    </span>

                    <svg
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#e52c5c] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="m6 9 6 6 6-6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {isOpen && (
                    <div
                      id={answerId}
                      className="grid grid-cols-[1px_minmax(0,1fr)] gap-5 px-6 pb-5 pl-8 sm:pl-11"
                    >
                      <div className="bg-[#ed4774]" />

                      <p className="text-sm leading-7 text-[#292633] sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}