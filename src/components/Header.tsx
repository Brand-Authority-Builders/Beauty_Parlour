"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Hair", href: "/hair" },
  { label: "Makeup", href: "/makeup" },
  { label: "Facial", href: "/facial" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const getLinkClass = (href: string) => {
    const isActive = pathname === href;

    return `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-[#e52c5c]"
        : "text-[#574744] hover:text-[#e52c5c]"
    }`;
  };

  const getMobileLinkClass = (href: string) => {
    const isActive = pathname === href;

    return `block border-b border-[#f0e7e1] py-3 text-sm font-medium transition-colors last:border-b-0 ${
      isActive
        ? "text-[#e52c5c]"
        : "text-[#574744] hover:text-[#e52c5c]"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#eadfd8] bg-[#fffdf9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        {/* Salon logo / brand */}
        <Link
          href="/"
          className="shrink-0"
          onClick={() => setMenuOpen(false)}
          aria-label="Rita's Beauty World home"
        >
          <span className="block font-serif text-xl font-semibold tracking-wide text-[#573c3b] sm:text-2xl">
            Rita's
          </span>
          <span className="block text-[10px] uppercase tracking-[0.24em] text-[#a16e72] sm:text-xs">
            Beauty World
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${getLinkClass(item.href)} ${
                  isActive
                    ? "underline decoration-[#e52c5c] decoration-2 underline-offset-8"
                    : ""
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop appointment button */}
        <Link
          href="/#contact"
          className="hidden rounded-full bg-[#9e626b] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#814b54] md:inline-flex"
        >
          Book Appointment
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#eadfd8] text-[#573c3b] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="text-2xl leading-none">
            {menuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#eadfd8] bg-[#fffdf9] px-5 py-4 md:hidden"
        >
          {navLinks.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={getMobileLinkClass(item.href)}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
                {isActive && (
                  <span className="ml-2" aria-hidden="true">
                    ●
                  </span>
                )}
              </Link>
            );
          })}

          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 block rounded-full bg-[#9e626b] px-5 py-3 text-center text-sm font-medium text-white hover:bg-[#814b54]"
          >
            Book Appointment
          </Link>
        </nav>
      )}
    </header>
  );
}