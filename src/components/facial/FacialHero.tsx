"use client";

import { useState } from "react";

export default function FacialHero() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#100e0b] text-white sm:min-h-[740px] lg:min-h-[790px]">
            {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2000&q=85')",
          backgroundPosition: "center 38%",
        }}
      />

      {/* Dark overlay for readable text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/90 to-black/10"
      />

      <div className="mx-auto flex min-h-[680px] max-w-[1600px] items-center px-6 py-16 sm:min-h-[740px] sm:px-10 lg:min-h-[790px] lg:px-[60px]">
        <div className="w-full max-w-[720px]">
          {/* Google reviews */}
          <div className="mb-12 flex items-center gap-4 sm:mb-14">
            <div className="flex -space-x-3" aria-hidden="true">
              {[
                "photo-1534528741775-53994a69daeb",
                "photo-1524504388940-b1c1722653e1",
                "photo-1500648767791-00dcc994a43e",
              ].map((photo) => (
                <div
                  key={photo}
                  className="h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-[#bda49a] sm:h-14 sm:w-14"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/${photo}?auto=format&fit=crop&w=120&h=120&q=80)`,
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                  }}
                />
              ))}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-semibold leading-none sm:text-3xl">
                  4.9
                </span>
                <span
                  className="text-xl tracking-[2px] text-white sm:text-2xl"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </span>
              </div>
              <p className="mt-1 text-sm text-white/90 sm:text-base">
                551 Google Reviews
              </p>
            </div>
          </div>

          {/* Hero heading */}
          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[88px]">
            <span className="text-[#f05a91]">Facial</span>{" "}
            <span className="text-white">in Raipur</span>
          </h1>

          {/* Decorative divider */}
          <div className="my-7 flex items-center gap-4 text-[#f05a91]">
            <span className="h-[2px] w-16 bg-[#f05a91]" />
            <span className="text-3xl leading-none">♧</span>
            <span className="h-[2px] w-16 bg-[#f05a91]" />
          </div>

          {/* Intro text */}
          <div className="max-w-[680px] space-y-5 text-base leading-8 text-white/90 sm:text-lg sm:leading-9">
            <p>
              Give your skin the care it deserves with our professional facial
              services in Raipur. At Rita&apos;s Beauty World, we use premium
              products and advanced techniques to deeply cleanse, nourish,
              and rejuvenate your skin—leaving it healthy, smooth and glowing.
            </p>

            <p>
              We help you discover top-rated beauty parlours and salons in
              Raipur that offer professional services, hygiene, quality
              products, and a luxurious experience.
            </p>

            {expanded && (
              <p>
                Whether you are looking for a refreshing cleanup, a
                nourishing facial, or a special-occasion glow, our team can
                help you explore options suited to your skin&apos;s needs.
                Consult your beauty professional about the most appropriate
                treatment for you.
              </p>
            )}
          </div>

          {/* Read more */}
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="mt-6 inline-flex items-center gap-3 text-lg font-medium text-white transition-colors hover:text-[#ff8bb0] sm:text-xl"
          >
            {expanded ? "Read less" : "Read more"}
            <span
              className={`inline-block text-xl transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            >
              ⌄
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}