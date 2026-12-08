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
  "";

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

  function toggleServiceCategory(serviceId: string) {
    setExpandedServices((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId]
    );
  }

  function handleFilterChange(filter: string) {
    setActiveFilter(filter);

    if (filter === "All") {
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
      setMessage(
        "Your details are ready, but the booking API has not been connected yet."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-[#eee5e2] bg-white px-3 py-2 text-sm text-[#382c2a] outline-none transition focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef]";

  const labelClass =
    "mb-1 block text-xs font-medium text-[#705f5b] sm:text-sm";

  const sectionTitleClass =
    "mb-2.5 font-serif text-base font-semibold text-[#573c3b] sm:text-lg";

  return (
    <section
  id="appointment"
  aria-labelledby="appointment-title"
  className="scroll-mt-24 bg-transparent px-4 py-7 sm:px-6 sm:py-10"
>
      <div className="mx-auto max-w-6xl">

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#f0e3e0] bg-white p-4 shadow-[0_12px_40px_rgba(79,43,49,0.07)] sm:p-5 lg:p-6"
        >
          {/* Header */}
          <div className="mb-4 text-center">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#a34e64] sm:text-xs">
              Rita&apos;s Beauty World
            </p>

            <h2
  id="appointment-title"
  className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-xl font-semibold leading-tight text-transparent sm:text-2xl"
>
  Let&apos;s Plan Your Beauty Appointment
</h2>

            <p className="mx-auto mt-1.5 max-w-2xl text-xs leading-5 text-[#8a7773] sm:text-sm">
              Choose your favourite treatments, select a convenient date and
              time, and share your details with us.
            </p>
          </div>

          {/* Customer Details */}
          <div className="mb-4 border-t border-[#f2e8e5] pt-3.5">
            <h3 className={sectionTitleClass}>
              Your Details
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="appointment-name" className={labelClass}>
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
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="appointment-email" className={labelClass}>
                  Email Address
                  <span className="ml-1 text-[10px] text-[#a18e89]">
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
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="appointment-phone" className={labelClass}>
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
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Treatment Selection */}
          <div className="mb-4 border-t border-[#f2e8e5] pt-3.5">
            <div className="mb-2.5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h3 className="font-serif text-base font-semibold text-[#573c3b] sm:text-lg">
                  Choose Your Treatments
                </h3>

                <p className="mt-0.5 text-[11px] text-[#8a7773] sm:text-xs">
                  Select a category to view its available treatments.
                </p>
              </div>

              <span className="rounded-full bg-[#fff0f2] px-2.5 py-1 text-[11px] font-semibold text-[#98465b]">
                {selectedServices.length} selected
              </span>
            </div>

            {loading && (
              <p className="rounded-lg bg-[#fff8f6] p-3 text-xs text-[#8a7773]">
                Loading services...
              </p>
            )}

            {loadError && (
              <div
                role="alert"
                className="rounded-lg border border-red-100 bg-red-50 p-3 text-xs text-red-700"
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
                {/* Category Filters */}
                <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1.5">
                  {filters.map((filter) => (
                    <button
                      type="button"
                      key={filter}
                      onClick={() => handleFilterChange(filter)}
                      aria-pressed={activeFilter === filter}
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition sm:text-xs ${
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
                  <p className="text-xs text-[#8a7773]">
                    No treatments are available in this category.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {visibleServices.map((service) => {
                      const isExpanded = expandedServices.includes(service.id);
                      const treatmentItems = service.items ?? [];

                      const selectedInCategory = treatmentItems.filter((item) =>
                        selectedServices.includes(item)
                      ).length;

                      return (
                        <div
                          key={service.id}
                          className={`min-w-0 overflow-hidden rounded-xl border transition ${
                            isExpanded
                              ? "border-[#d9a9b3] bg-[#fffdfc]"
                              : "border-[#f0e7e5] bg-white"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleServiceCategory(service.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`service-items-${service.id}`}
                            className="flex w-full items-center justify-between gap-3 p-3 text-left transition hover:bg-[#fff8f6]"
                          >
                            <span className="min-w-0">
                              <span className="block text-xs font-semibold text-[#713e49] sm:text-sm">
                                {service.name}
                              </span>

                              <span className="mt-0.5 block text-[11px] leading-4 text-[#8a7773]">
                                {service.title}
                              </span>

                              {selectedInCategory > 0 && (
                                <span className="mt-1 inline-flex rounded-full bg-[#fff0f2] px-2 py-0.5 text-[10px] font-semibold text-[#98465b]">
                                  {selectedInCategory} selected
                                </span>
                              )}
                            </span>

                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#ead8d8] text-base text-[#a34e64] transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            >
                              ⌄
                            </span>
                          </button>

                          {isExpanded && (
                            <div
                              id={`service-items-${service.id}`}
                              className="border-t border-[#f2e8e5] px-3 pb-3 pt-2.5"
                            >
                              {treatmentItems.length > 0 ? (
                                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                                  {treatmentItems.map((item) => {
                                    const checked =
                                      selectedServices.includes(item);

                                    return (
                                      <label
                                        key={`${service.id}-${item}`}
                                        className={`flex cursor-pointer items-start gap-2 rounded-lg border p-2 text-xs transition ${
                                          checked
                                            ? "border-[#c88996] bg-[#fff0f2] text-[#884454]"
                                            : "border-[#f1e9e6] text-[#705f5b] hover:border-[#e2c5c8] hover:bg-[#fffaf8]"
                                        }`}
                                      >
                                        <input
                                          type="checkbox"
                                          checked={checked}
                                          onChange={() => toggleTreatment(item)}
                                          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#a34e64]"
                                        />

                                        <span className="leading-4">
                                          {item}
                                        </span>
                                      </label>
                                    );
                                  })}
                                </div>
                              ) : (
                                <p className="text-xs text-[#8a7773]">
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

            {/* Selected Treatment Chips */}
            {selectedServices.length > 0 && (
              <div className="mt-2.5">
                <p className="mb-1.5 text-[11px] font-semibold text-[#705f5b]">
                  Your selected treatments
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {selectedServices.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => toggleTreatment(item)}
                      title={`Remove ${item}`}
                      className="rounded-full bg-[#fff0d8] px-2.5 py-1 text-[11px] font-medium text-[#89623d] transition hover:bg-[#ffe4b8]"
                    >
                      {item} ×
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Preferred Date & Time - One Single Block */}
          <div className="mb-4 rounded-xl border border-[#f0e3e0] bg-[#fffdfc] p-3.5 sm:p-4">
            <h3 className="mb-2.5 font-serif text-base font-semibold text-[#573c3b] sm:text-lg">
              Preferred Date &amp; Time
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="appointment-date" className={labelClass}>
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
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="appointment-time" className={labelClass}>
                  Appointment Time *
                </label>

                <select
                  id="appointment-time"
                  required
                  value={form.time}
                  onChange={(event) =>
                    updateField("time", event.target.value)
                  }
                  className={inputClass}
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

                <p className="mt-1 text-[10px] text-[#a18e89]">
                  Available selection times: 9:00 AM–8:30 PM.
                </p>
              </div>
            </div>
          </div>

          {/* Optional Notes */}
          <div className="mb-4">
            <label htmlFor="appointment-notes" className={labelClass}>
              Special Requests or Notes
              <span className="ml-1 text-[10px] text-[#a18e89]">
                (Optional)
              </span>
            </label>

            <textarea
              id="appointment-notes"
              rows={2}
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="Tell us about your preferences or any special requirements..."
              className="w-full resize-y rounded-lg border border-[#eee5e2] bg-white px-3 py-2 text-xs text-[#382c2a] outline-none placeholder:text-[#b3a6a2] focus:border-[#b66b7b] focus:ring-2 focus:ring-[#fbedef] sm:text-sm"
            />
          </div>

          {/* Status Message */}
          {message && (
            <p
              role="status"
              className="mb-3 rounded-lg border border-[#f1d9dd] bg-[#fff3f4] p-2.5 text-xs leading-5 text-[#8c414b]"
            >
              {message}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting || loading || Boolean(loadError)}
            className="w-full rounded-full bg-gradient-to-r from-[#b34f6b] to-[#913a57] px-5 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-[0_6px_18px_rgba(163,69,96,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(163,69,96,0.28)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Please wait..." : "Request an Appointment"}
          </button>

          <p className="mt-2 text-center text-[10px] leading-4 text-[#a18e89] sm:text-xs">
            Your preferred date and time are requests and will need confirmation
            from the salon.
          </p>
        </form>
      </div>
    </section>
  );
}
