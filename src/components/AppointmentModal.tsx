"use client";

import { useEffect, useMemo, useState } from "react";

type Service = {
  id: string;
  page: string[];
  name: string;
  title: string;
  items?: string[];
};

type ApiResponse = {
  success: boolean;
  data: Service[];
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:4000";

// function getToday() {
//   const now = new Date();
//   const year = now.getFullYear();
//   const month = String(now.getMonth() + 1).padStart(2, "0");
//   const day = String(now.getDate()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// }

export default function AppointmentModal() {
  const [services, setServices] = useState<Service[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedServices, setExpandedServices] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
  });

  // const today = getToday();
  const [today, setToday] = useState("");

useEffect(() => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  setToday(`${year}-${month}-${day}`);
}, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadServices() {
      setLoading(true);
      setLoadError("");

      try {
        const response = await fetch(`${API_URL}/api/services`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load services");
        }

        const result: ApiResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid services response");
        }

        setServices(result.data);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setLoadError(
            "Unable to load services. Please check the server connection."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => controller.abort();
  }, []);

  const filters = useMemo(
    () => ["All", ...services.map((service) => service.name)],
    [services]
  );

  const visibleServices = useMemo(() => {
    if (activeFilter === "All") {
      return services;
    }

    return services.filter((service) => service.name === activeFilter);
  }, [services, activeFilter]);

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setMessage("");
  }

  // Expand or collapse a category to reveal its sub-services.
  function toggleServiceCategory(serviceId: string) {
    setExpandedServices((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId]
    );
  }

  // Selecting a category filter also opens that category's sub-services.
  function handleFilterChange(filter: string) {
    setActiveFilter(filter);

    if (filter === "All") {
      // Return to the category overview without opening every category.
      setExpandedServices([]);
    } else {
      const matchingService = services.find(
        (service) => service.name === filter
      );

      if (matchingService) {
        setExpandedServices((current) =>
          current.includes(matchingService.id)
            ? current
            : [...current, matchingService.id]
        );
      }
    }
  }

  function toggleTreatment(item: string) {
    setSelectedServices((current) =>
      current.includes(item)
        ? current.filter((selected) => selected !== item)
        : [...current, item]
    );

    setMessage("");
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setMessage("");

    if (selectedServices.length === 0) {
      setMessage("Please select at least one treatment.");
      return;
    }

    if (!form.date) {
      setMessage("Please choose an appointment date.");
      return;
    }

    if (form.date < today) {
      setMessage("Please choose today or a future date.");
      return;
    }

    if (!form.time) {
      setMessage("Please choose an appointment time.");
      return;
    }

    setSubmitting(true);

    try {
      // Connect your booking POST endpoint here.
      // The services endpoint only retrieves the service catalogue.
      setMessage(
        "Your details are ready, but the booking API has not been connected yet."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-title"
      className="scroll-mt-24 bg-[#fff8f6] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#a34e64]">
            Rita&apos;s Beauty World
          </p>

          <h2
            id="appointment-title"
            className="font-serif text-3xl font-semibold leading-tight text-[#382c2a] sm:text-4xl"
          >
            Let&apos;s Plan Your Beauty Appointment
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#8a7773] sm:text-base">
            Choose your favourite treatments, select a convenient date and
            time, and share your details with us.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#f0e3e0] bg-white p-5 shadow-[0_18px_60px_rgba(79,43,49,0.08)] sm:p-8 lg:p-10"
        >
          {/* Customer details */}
          <div className="mb-8">
            <h3 className="mb-5 font-serif text-xl font-semibold text-[#573c3b]">
              Your Details
            </h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="appointment-name"
                  className="mb-2 block text-sm font-medium text-[#705f5b]"
                >
                  Full Name *
                </label>

                <input
                  id="appointment-name"
                  required
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#eee5e2] bg-white px-4 py-3 text-sm text-[#382c2a] outline-none transition focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef]"
                />
              </div>

              <div>
                <label
                  htmlFor="appointment-email"
                  className="mb-2 block text-sm font-medium text-[#705f5b]"
                >
                  Email Address
                  <span className="ml-1 text-xs text-[#a18e89]">
                    (Optional)
                  </span>
                </label>

                <input
                  id="appointment-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#eee5e2] bg-white px-4 py-3 text-sm text-[#382c2a] outline-none transition focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef]"
                />
              </div>

              <div>
                <label
                  htmlFor="appointment-phone"
                  className="mb-2 block text-sm font-medium text-[#705f5b]"
                >
                  Phone Number *
                </label>

                <input
                  id="appointment-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-[#eee5e2] bg-white px-4 py-3 text-sm text-[#382c2a] outline-none transition focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef]"
                />
              </div>
            </div>
          </div>

          {/* Treatment selection */}
          <div className="mb-8 border-t border-[#f2e8e5] pt-7">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#573c3b]">
                  Choose Your Treatments
                </h3>

                <p className="mt-1 text-sm text-[#8a7773]">
                  Select a category to view its available treatments.
                </p>
              </div>

              <span className="rounded-full bg-[#fff0f2] px-3 py-1.5 text-xs font-semibold text-[#98465b]">
                {selectedServices.length} selected
              </span>
            </div>

            {loading && (
              <p className="rounded-xl bg-[#fff8f6] p-5 text-sm text-[#8a7773]">
                Loading services...
              </p>
            )}

            {loadError && (
              <div
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700"
              >
                {loadError}

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="ml-2 font-semibold underline"
                >
                  Reload page
                </button>
              </div>
            )}

            {!loading && !loadError && (
              <>
                {/* Category filters */}
                <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                  {filters.map((filter) => (
                    <button
                      type="button"
                      key={filter}
                      onClick={() => handleFilterChange(filter)}
                      aria-pressed={activeFilter === filter}
                      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                        activeFilter === filter
                          ? "border-[#a34e64] bg-[#a34e64] text-white"
                          : "border-[#eadfd8] bg-white text-[#705a57] hover:border-[#c68c98]"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                {visibleServices.length === 0 ? (
                  <p className="text-sm text-[#8a7773]">
                    No treatments are available in this category.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {visibleServices.map((service) => {
                      const isExpanded = expandedServices.includes(service.id);
                      const treatmentItems = service.items ?? [];
                      const selectedInCategory = treatmentItems.filter((item) =>
                        selectedServices.includes(item)
                      ).length;

                      return (
                        <div
                          key={service.id}
                          className={`min-w-0 overflow-hidden rounded-2xl border transition ${
                            isExpanded
                              ? "border-[#d9a9b3] bg-[#fffdfc]"
                              : "border-[#f0e7e5] bg-white"
                          }`}
                        >
                          {/* Clicking the category reveals its sub-services */}
                          <button
                            type="button"
                            onClick={() => toggleServiceCategory(service.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`service-items-${service.id}`}
                            className="flex w-full items-center justify-between gap-4 p-4 text-left transition hover:bg-[#fff8f6] sm:p-5"
                          >
                            <span className="min-w-0">
                              <span className="block font-semibold text-[#713e49]">
                                {service.name}
                              </span>

                              <span className="mt-1 block text-xs leading-5 text-[#8a7773]">
                                {service.title}
                              </span>

                              {selectedInCategory > 0 && (
                                <span className="mt-2 inline-flex rounded-full bg-[#fff0f2] px-2.5 py-1 text-xs font-semibold text-[#98465b]">
                                  {selectedInCategory} selected
                                </span>
                              )}
                            </span>

                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ead8d8] text-lg text-[#a34e64] transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            >
                             ⌄
                            </span>
                          </button>

                          {/* Sub-services are hidden until the category is opened */}
                          {isExpanded && (
                            <div
                              id={`service-items-${service.id}`}
                              className="border-t border-[#f2e8e5] px-4 pb-4 pt-4 sm:px-5 sm:pb-5"
                            >
                              {treatmentItems.length > 0 ? (
                                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                  {treatmentItems.map((item) => {
                                    const checked =
                                      selectedServices.includes(item);

                                    return (
                                      <label
                                        key={`${service.id}-${item}`}
                                        className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-sm transition ${
                                          checked
                                            ? "border-[#c88996] bg-[#fff0f2] text-[#884454]"
                                            : "border-[#f1e9e6] text-[#705f5b] hover:border-[#e2c5c8] hover:bg-[#fffaf8]"
                                        }`}
                                      >
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          onChange={() => toggleTreatment(item)}
                                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#a34e64]"
                                        />

                                        <span className="leading-5">
                                          {item}
                                        </span>
                                      </label>
                                    );
                                  })}
                                </div>
                              ) : (
                                <p className="text-sm text-[#8a7773]">
                                  No individual treatments are listed for this
                                  category.
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* Selected treatment chips */}
            {selectedServices.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold text-[#705f5b]">
                  Your selected treatments
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedServices.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => toggleTreatment(item)}
                      title={`Remove ${item}`}
                      className="rounded-full bg-[#fff0d8] px-3 py-1.5 text-xs font-medium text-[#89623d] transition hover:bg-[#ffe4b8]"
                    >
                      {item} ×
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Appointment date and time */}
          <div className="mb-8 border-t border-[#f2e8e5] pt-7">
            <h3 className="mb-5 font-serif text-xl font-semibold text-[#573c3b]">
              Preferred Date &amp; Time
            </h3>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="appointment-date"
                  className="mb-2 block text-sm font-medium text-[#705f5b]"
                >
                  Appointment Date *
                </label>

                <input
                  id="appointment-date"
                  type="date"
                  required
                  min={today}
                  value={form.date}
                  onChange={(event) =>
                    updateField("date", event.target.value)
                  }
                  className="w-full rounded-xl border border-[#eee5e2] bg-white px-4 py-3 text-sm text-[#705f5b] outline-none focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef]"
                />
              </div>

              <div>
                <label
                  htmlFor="appointment-time"
                  className="mb-2 block text-sm font-medium text-[#705f5b]"
                >
                  Appointment Time *
                </label>

                <select
                  id="appointment-time"
                  required
                  value={form.time}
                  onChange={(event) =>
                    updateField("time", event.target.value)
                  }
                  className="w-full rounded-xl border border-[#eee5e2] bg-white px-4 py-3 text-sm text-[#705f5b] outline-none focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef]"
                >
                  <option value="">Select a time</option>

                  {Array.from({ length: 24 }, (_, index) => {
                    const hour = Math.floor(index / 2) + 9;
                    const minute = index % 2 === 0 ? "00" : "30";
                    const value = `${String(hour).padStart(2, "0")}:${minute}`;
                    const hour12 = hour % 12 || 12;
                    const period = hour >= 12 ? "PM" : "AM";
                    const label = `${hour12}:${minute} ${period}`;

                    return hour < 21 ? (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ) : null;
                  })}
                </select>

                <p className="mt-2 text-xs text-[#a18e89]">
                  Available selection times: 9:00 AM–8:30 PM.
                </p>
              </div>
            </div>
          </div>

          {/* Optional notes */}
          <div className="mb-6 border-t border-[#f2e8e5] pt-7">
            <label
              htmlFor="appointment-notes"
              className="mb-2 block text-sm font-medium text-[#705f5b]"
            >
              Special Requests or Notes
              <span className="ml-1 text-xs text-[#a18e89]">
                (Optional)
              </span>
            </label>

            <textarea
              id="appointment-notes"
              rows={4}
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="Tell us about your preferences or any special requirements..."
              className="w-full resize-y rounded-xl border border-[#eee5e2] bg-white px-4 py-3 text-sm text-[#382c2a] outline-none placeholder:text-[#b3a6a2] focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef]"
            />
          </div>

          {message && (
            <p
              role="status"
              className="mb-5 rounded-xl border border-[#f1d9dd] bg-[#fff3f4] p-4 text-sm leading-6 text-[#8c414b]"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || loading || Boolean(loadError)}
            className="w-full rounded-full bg-gradient-to-r from-[#b34f6b] to-[#913a57] px-6 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(163,69,96,0.22)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(163,69,96,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Please wait..." : "Request an Appointment"}
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-[#a18e89]">
            Your preferred date and time are requests and will need confirmation
            from the salon.
          </p>
        </form>
      </div>
    </section>
  );
}
