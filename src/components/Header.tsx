
"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Phone, CalendarDays } from "lucide-react";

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
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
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
  return `/service/${createSlug(service.name)}`;
}

/**
 * The outer component provides a Suspense boundary for usePathname().
 * This allows Next.js to prerender the surrounding page safely.
 */
export default function Header() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 border-b border-[#f0e7e5] bg-white/95 backdrop-blur-xl">
          <div className="mx-auto flex h-[60px] max-w-7xl items-center px-4 sm:px-5 md:h-[76px] md:px-8">
            <Link href="/" aria-label="Rita's Beauty World home" className="shrink-0 leading-none">
              <span className="block font-serif text-2xl font-bold tracking-tight text-[#713e49] sm:text-[28px]">
                Rita&apos;s
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] text-[#a16e72] sm:text-[10px]">
                Beauty World
              </span>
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
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const isHomePage = pathname === "/";

  const currentServiceSlug = pathname.startsWith("/service/")
    ? pathname.split("/")[2]
    : null;

  useEffect(() => {
    if (!servicesOpen && !mobileServicesOpen) return;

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
  }, [servicesOpen, mobileServicesOpen, retryCount]);

  function closeMenus() {
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }

  useEffect(() => {
    closeMenus();
    // Close dropdowns whenever the route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  function ServicesList({ mobile = false }: { mobile?: boolean }) {
    const linkClass = mobile
      ? "block border-b border-[#f5eeec] px-4 py-3.5 text-sm font-medium transition"
      : "block border-b border-[#f5eeec] px-5 py-3.5 text-sm font-medium transition last:border-b-0";

    const allServicesClass = isHomePage
      ? "bg-[#fff0ef] font-semibold text-[#a34e64]"
      : "bg-[#fff8f7] font-medium text-[#574744] hover:bg-[#fff0ef] hover:text-[#a34e64]";

    return (
      <div
        className={
          mobile
            ? ""
            : "absolute left-1/2 top-[75px] z-50 w-72 -translate-x-1/2 pt-2"
        }
      >
        <div
          className={
            mobile
              ? ""
              : "overflow-hidden rounded-2xl border border-[#f0e7e5] bg-white shadow-[0_18px_55px_rgba(79,43,49,0.13)]"
          }
        >
          <Link
            href="/"
            onClick={closeMenus}
            aria-current={isHomePage ? "page" : undefined}
            className={`block border-b border-[#f0e7e5] ${
              mobile ? "px-4" : "px-5"
            } py-3.5 text-sm transition ${allServicesClass}`}
          >
            All Services
          </Link>

          {loading && (
            <p className="px-5 py-4 text-sm text-[#8d7774]">
              Loading services...
            </p>
          )}

          {error && !loading && (
            <div className="px-5 py-4">
              <p className="text-sm text-[#8d7774]">
                Unable to load services.
              </p>

              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="mt-2 text-sm font-semibold text-[#a34e64] underline"
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && allServices.length === 0 && (
            <p className="px-5 py-4 text-sm text-[#8d7774]">
              No services available.
            </p>
          )}

          {!loading &&
            !error &&
            allServices.map((service) => {
              const href = getServiceHref(service);
              const isCurrentService =
                currentServiceSlug === createSlug(service.name);

              return (
                <Link
                  key={service.id}
                  href={href}
                  onClick={closeMenus}
                  aria-current={isCurrentService ? "page" : undefined}
                  className={`${linkClass} ${
                    isCurrentService
                      ? "bg-[#fff0ef] font-semibold text-[#a34e64]"
                      : "text-[#574744] hover:bg-[#fff3f3] hover:text-[#a34e64]"
                  }`}
                >
                  {service.name}
                </Link>
              );
            })}
        </div>
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#f0e7e5] bg-white/95 backdrop-blur-xl">
      {/* Top row: logo + desktop navigation / mobile booking button */}
      <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-5 md:h-[76px] md:gap-5 md:px-8">
        {/* Brand logo */}
        <Link
          href="/"
          onClick={closeMenus}
          aria-label="Rita's Beauty World home"
          className="shrink-0 leading-none"
        >
          <span className="block font-serif text-2xl font-bold tracking-tight text-[#713e49] sm:text-[28px]">
            Rita&apos;s
          </span>

          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] text-[#a16e72] sm:text-[10px]">
            Beauty World
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden h-full items-center gap-8 md:flex"
        >
          <div
            className="relative flex h-full items-center"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((open) => !open)}
              onFocus={() => setServicesOpen(true)}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                servicesOpen
                  ? "text-[#a34e64]"
                  : "text-[#574744] hover:text-[#a34e64]"
              }`}
            >
              Services

              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && <ServicesList />}
          </div>

          <Link
            href="/#why-choose-us"
            onClick={closeMenus}
            className="text-sm font-medium text-[#574744] transition hover:text-[#a34e64]"
          >
            About Us
          </Link>

          <Link
            href="/#reviews"
            onClick={closeMenus}
            className="text-sm font-medium text-[#574744] transition hover:text-[#a34e64]"
          >
            Reviews
          </Link>
        </nav>

        {/* Desktop phone number and booking button */}
        <div className="hidden items-center gap-5 md:flex">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-[#6b4c4d] transition hover:text-[#a34e64]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fbedef] text-[#a34e64]">
              <Phone size={16} />
            </span>

            +91 98765 43210
          </a>

          <Link
            href="/#appointment"
            onClick={closeMenus}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b34f6b] to-[#913a57] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(163,69,96,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_9px_25px_rgba(163,69,96,0.34)]"
          >
            Book Appointment

            <span className="transition-transform group-hover:translate-x-1">
              ›
            </span>
          </Link>
        </div>

        {/* Mobile booking button */}
        <Link
          href="/#appointment"
          onClick={closeMenus}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#b34f6b] to-[#913a57] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(163,69,96,0.24)] transition hover:brightness-95 sm:px-4 sm:text-sm md:hidden"
        >
          <CalendarDays size={14} />
          Book Appointment
        </Link>
      </div>

      {/* Mobile second row */}
      <nav
        aria-label="Mobile navigation"
        className="flex h-11 items-center justify-around border-t border-[#f5eeec] px-4 sm:px-5 md:hidden"
      >
        <button
          type="button"
          onClick={() => setMobileServicesOpen((open) => !open)}
          aria-expanded={mobileServicesOpen}
          aria-haspopup="true"
          className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
            mobileServicesOpen
              ? "text-[#a34e64]"
              : "text-[#574744] hover:text-[#a34e64]"
          }`}
        >
          Services

          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              mobileServicesOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <Link
          href="/#why-choose-us"
          onClick={closeMenus}
          className="text-sm font-medium text-[#574744] transition hover:text-[#a34e64]"
        >
          About Us
        </Link>

        <Link
          href="/#reviews"
          onClick={closeMenus}
          className="text-sm font-medium text-[#574744] transition hover:text-[#a34e64]"
        >
          Reviews
        </Link>
      </nav>

      {/* Mobile Services dropdown */}
      {mobileServicesOpen && (
        <div className="absolute inset-x-0 top-full max-h-[65vh] overflow-y-auto border-b border-[#f0e7e5] bg-white shadow-[0_12px_25px_rgba(79,43,49,0.12)] md:hidden">
          <ServicesList mobile />
        </div>
      )}
    </header>
  );
}
