"use client";
//changes vercel
import { useEffect, useMemo, useState } from "react";

type Service = { id: string; name: string; title: string; items?: string[] };
type ServicesResponse = { success: boolean; data: Service[] };
const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ?? "";
const iconClass = "inline-flex h-5 w-5 items-center justify-center text-lg leading-none";

export default function AppointmentModal() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const [dateTimeOpen, setDateTimeOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ fullName: "", phone: "", email: "", notes: "" });

  useEffect(() => {
    const controller = new AbortController();
    async function loadServices() {
      setLoading(true); setLoadError("");
      try {
        const response = await fetch(`${API_URL}/api/services`, { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("Unable to load services");
        const result = (await response.json()) as ServicesResponse;
        if (!result.success || !Array.isArray(result.data)) throw new Error("Invalid services response");
        setServices(result.data);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") setLoadError("Unable to load services. Please check the server connection.");
      } finally { if (!controller.signal.aborted) setLoading(false); }
    }
    loadServices();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setTreatmentsOpen(false); setDateTimeOpen(false); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filters = useMemo(() => ["All", ...services.map(({ name }) => name)], [services]);
  const visibleServices = useMemo(() => activeFilter === "All" ? services : services.filter(({ name }) => name === activeFilter), [activeFilter, services]);
  const treatmentSummary = selectedServices.length === 0 ? "Select one or more services" : selectedServices.length <= 2 ? `${selectedServices.join(", ")} (${selectedServices.length} selected)` : `${selectedServices.slice(0, 2).join(", ")} +${selectedServices.length - 2} more`;

  function updateField(field: keyof typeof form, value: string) { setForm((current) => ({ ...current, [field]: value })); setMessage(""); }
  function toggleTreatment(treatment: string) { setSelectedServices((current) => current.includes(treatment) ? current.filter((selected) => selected !== treatment) : [...current, treatment]); setMessage(""); }
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || selectedServices.length === 0) { setMessage("Please enter your name, phone number, and select at least one treatment."); return; }
    setMessage("Online appointment submission is not available yet. Please contact the salon to confirm your preferred date and time.");
  }

  return <section id="appointment" aria-labelledby="appointment-title" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-10">
    <article className="mx-auto w-full max-w-lg rounded-[8px] border border-[#DEBFC2] bg-white p-6 text-[#24181A] shadow-lg">
      <header className="mb-6 text-center"><div className="mb-1 flex items-center justify-center gap-2"><span className="h-px w-8 bg-[#DEBFC2]" /><span className="h-px w-8 bg-[#DEBFC2]" /></div><h2 id="appointment-title" className="font-serif text-lg font-semibold leading-6">Book Appointment with Ritas Beauty World</h2><p className="mt-1 text-xs leading-4 text-[#574144]">Get beauty services from Ritas Beauty World by booking an online appointment.</p></header>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Field label="Full Name" required icon="♙"><input id="appointment-name" required autoComplete="name" value={form.fullName} onChange={(event) => updateField("fullName", event.target.value)} placeholder="Enter your full name" className="booking-input booking-icon-input" /></Field>
        <Field label="Phone Number" required icon="☎"><input id="appointment-phone" type="tel" inputMode="tel" required autoComplete="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} placeholder="+91 98765 43210" className="booking-input booking-icon-input tabular-nums" /></Field>
        <Field label="Email Address" optional icon="✉"><input id="appointment-email" type="email" inputMode="email" autoComplete="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="you@example.com" className="booking-input booking-icon-input" /></Field>
        <div className="flex flex-col gap-1"><Label text="Choose Your Treatments" required /><button type="button" onClick={() => setTreatmentsOpen(true)} className="booking-trigger"><span className="flex min-w-0 items-center gap-2"><span className={`${iconClass} shrink-0 text-[#8E1638]`}>❋</span><span className="truncate text-left">{loading ? "Loading services…" : treatmentSummary}</span></span><span className={`${iconClass} shrink-0 text-[#8E1638]`}>›</span></button>{selectedServices.length > 0 && <div className="flex flex-wrap items-center justify-between gap-1 pt-1"><div className="flex flex-wrap gap-1">{selectedServices.map((service) => <button key={service} type="button" onClick={() => toggleTreatment(service)} aria-label={`Remove ${service}`} className="booking-chip">{service}<span aria-hidden="true">×</span></button>)}</div><button type="button" onClick={() => setTreatmentsOpen(true)} className="text-xs font-bold text-[#8E1638] hover:underline">Edit</button></div>}</div>
        <div className="flex flex-col gap-1"><Label text="Preferred Date & Time" required /><button type="button" onClick={() => setDateTimeOpen(true)} className="booking-trigger"><span className="flex min-w-0 items-center gap-2"><span className={`${iconClass} shrink-0 text-[#8E1638]`}>◫</span><span className="text-left">Availability is currently unavailable</span></span><span className={`${iconClass} shrink-0 text-[#8E1638]`}>›</span></button><div className="flex flex-wrap items-center justify-between gap-1 pt-1"><span className="booking-chip"><span className="text-[#8E1638]">◷</span> Contact the salon for availability</span><button type="button" onClick={() => setDateTimeOpen(true)} className="text-xs font-bold text-[#8E1638] hover:underline">Edit</button></div></div>
        <label className="flex flex-col gap-1"><Label text="Special Requests or Notes" optional /><textarea id="appointment-notes" rows={3} value={form.notes} onChange={(event) => updateField("notes", event.target.value)} placeholder="Tell us about your preferences or any special requirements..." className="booking-input resize-y px-4 py-2" /></label>
        {message && <p role="status" className="rounded border border-[#8E1638] bg-[#FFF0F1] p-4 text-sm text-[#24181A]">{message}</p>}
        <button type="submit" disabled={loading || Boolean(loadError)} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded bg-[#8E1638] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[#6A0024] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A0024] disabled:cursor-not-allowed disabled:opacity-60"><span className={iconClass}>◫</span>Request an Appointment</button>
      </form>
    </article>
    {treatmentsOpen && <TreatmentsDialog filters={filters} activeFilter={activeFilter} setActiveFilter={setActiveFilter} visibleServices={visibleServices} selectedServices={selectedServices} toggleTreatment={toggleTreatment} loading={loading} loadError={loadError} onClose={() => setTreatmentsOpen(false)} />}
    {dateTimeOpen && <DateTimeDialog onClose={() => setDateTimeOpen(false)} />}
  </section>;
}

function TreatmentsDialog({ filters, activeFilter, setActiveFilter, visibleServices, selectedServices, toggleTreatment, loading, loadError, onClose }: { filters: string[]; activeFilter: string; setActiveFilter: (filter: string) => void; visibleServices: Service[]; selectedServices: string[]; toggleTreatment: (treatment: string) => void; loading: boolean; loadError: string; onClose: () => void }) {
  return <div role="dialog" aria-modal="true" aria-labelledby="treatments-modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-3 sm:items-center sm:p-6"><article className="my-3 max-h-[calc(100dvh-48px)] w-full max-w-2xl overflow-y-auto rounded-[8px] border border-[#DEBFC2] bg-white p-4 text-[#24181A] shadow-xl sm:my-6 sm:max-h-[calc(100dvh-96px)] sm:p-6"><header className="mb-4 flex items-start justify-between gap-4"><div><h3 id="treatments-modal-title" className="font-serif text-[22px] font-bold leading-7">Choose Your Treatments</h3><p className="mt-1 text-xs text-[#574144]">Select one or more services</p></div><button type="button" onClick={onClose} aria-label="Close treatments pop-up" className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-[#574144] hover:bg-[#FFF0F1]">×</button></header>{loading ? <p className="rounded border border-[#DEBFC2] bg-[#FFF0F1] p-4 text-sm text-[#574144]">Loading services…</p> : loadError ? <p role="alert" className="rounded border border-[#BA1A1A] bg-[#FFDAD6] p-4 text-sm text-[#93000A]">{loadError}</p> : <><div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Treatment categories">{filters.map((filter) => <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${activeFilter === filter ? "bg-[#8E1638] text-white" : "border border-[#DEBFC2] bg-white text-[#24181A] hover:bg-[#FFF0F1]"}`}>{filter}</button>)}</div><div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">{visibleServices.flatMap((service) => (service.items ?? []).map((item) => { const checked = selectedServices.includes(item); return <label key={`${service.id}-${item}`} className={`flex cursor-pointer items-center gap-2 rounded border p-2 text-sm font-bold transition-colors ${checked ? "border-[#8E1638] bg-[#FFF0F1]" : "border-[#DEBFC2] bg-white hover:bg-[#FFF0F1]"}`}><input type="checkbox" checked={checked} onChange={() => toggleTreatment(item)} className="sr-only" /><span aria-hidden="true" className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-[#DEBFC2] bg-white text-xs leading-none text-black">{checked && "✓"}</span><span>{item}</span></label>; }))}</div>{visibleServices.every((service) => !service.items?.length) && <p className="mb-6 text-sm text-[#574144]">No individual treatments are available in this category.</p>}</>}<footer className="flex justify-end gap-2 border-t border-[#DEBFC2] pt-4"><button type="button" onClick={onClose} className="min-h-10 rounded border border-[#DEBFC2] px-6 py-2 text-sm font-bold hover:bg-[#FFF0F1]">Cancel</button><button type="button" onClick={onClose} className="min-h-10 rounded bg-[#8E1638] px-6 py-2 text-sm font-bold text-white hover:bg-[#6A0024]">Apply Selection</button></footer></article></div>;
}

function DateTimeDialog({ onClose }: { onClose: () => void }) {
  return <div role="dialog" aria-modal="true" aria-labelledby="datetime-modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6"><article className="w-full max-w-2xl rounded-[8px] border border-[#DEBFC2] bg-white p-6 text-[#24181A] shadow-xl"><header className="mb-4 flex items-start justify-between gap-4"><div><h3 id="datetime-modal-title" className="font-serif text-[22px] font-bold leading-7">Choose Preferred Date & Time</h3><p className="mt-1 text-xs text-[#574144]">Select a convenient date and time</p></div><button type="button" onClick={onClose} aria-label="Close date and time pop-up" className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-[#574144] hover:bg-[#FFF0F1]">×</button></header><div className="grid grid-cols-1 gap-6 border-y border-[#DEBFC2] py-6 md:grid-cols-12"><div className="md:col-span-6"><h4 className="mb-4 text-sm font-bold">Select a Date</h4><p className="rounded border border-[#DEBFC2] bg-[#FFF0F1] p-4 text-sm text-[#574144]">Date availability is not provided by an existing API.</p></div><div className="md:col-span-6"><h4 className="mb-4 text-sm font-bold">Available Time Slots</h4><p className="rounded border border-[#DEBFC2] bg-[#FFF0F1] p-4 text-sm text-[#574144]">Time-slot availability is not provided by an existing API.</p></div></div><footer className="flex justify-end gap-2 pt-4"><button type="button" onClick={onClose} className="min-h-10 rounded border border-[#DEBFC2] px-6 py-2 text-sm font-bold hover:bg-[#FFF0F1]">Cancel</button><button type="button" onClick={onClose} className="min-h-10 rounded bg-[#8E1638] px-6 py-2 text-sm font-bold text-white hover:bg-[#6A0024]">Confirm</button></footer></article></div>;
}

function Label({ text, required, optional }: { text: string; required?: boolean; optional?: boolean }) { return <span className="text-sm font-bold leading-5">{text} {required && <span className="text-[#8E1638]">*</span>}{optional && <span className="text-xs font-normal text-[#574144]">(Optional)</span>}</span>; }
function Field({ label, required, optional, icon, children }: { label: string; required?: boolean; optional?: boolean; icon: string; children: React.ReactNode }) { return <label className="flex flex-col gap-1"><Label text={label} required={required} optional={optional} /><span className="relative flex items-center"><span aria-hidden="true" className="pointer-events-none absolute left-3 text-lg text-[#574144]">{icon}</span>{children}</span></label>; }
