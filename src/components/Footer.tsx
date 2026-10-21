import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Hair", href: "/hair" },
  { label: "Makeup", href: "/makeup" },
  { label: "Facial", href: "/facial" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#eadfd8] bg-[#f8f0eb] text-[#574744]">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand information */}
          <div>
            <Link href="/" className="inline-block">
              <span className="block font-serif text-2xl font-semibold text-[#573c3b]">
                Rita's Beauty World
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#796663]">
              Your beauty, our passion. Discover a relaxing salon experience
              with services designed to help you look and feel your best.
            </p>

            <p className="mt-4 text-sm text-[#796663]">
              Raipur, Chhattisgarh
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#573c3b]">
              Quick Links
            </h2>

            <ul className="mt-4 space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm transition-colors hover:text-[#a65f6a]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div id="contact">
            <h2 className="font-serif text-lg font-semibold text-[#573c3b]">
              Get in Touch
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#796663]">
              Have a question or want to book your next beauty appointment?
              We'd love to hear from you.
            </p>

            <p className="mt-4 text-sm">
              <span className="font-medium">Location:</span> Raipur,
              Chhattisgarh
            </p>

            {/* Add the salon's real phone number and social links here
                when you have the details. */}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-[#e6d8d0] pt-6">
          <p className="text-center text-xs leading-6 text-[#8a736e]">
            © 2026 Rita's Beauty World. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

if (typeof window === 'undefined') {
  // 🏢 Running on the SERVER (SSR)
  console.log("This code is running on the server.");
} else {
  // 🌐 Running on the CLIENT (Browser)
  console.log("This code is running in the browser.");
}