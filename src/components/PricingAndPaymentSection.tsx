
export default function PricingAndPaymentSection() {
  const paymentMethods = [
    "Cash",
    "UPI, including Google Pay, PhonePe, etc.",
    "Credit Cards, including Visa, Mastercard, and RuPay",
    "Debit Cards, including Visa, Mastercard, and RuPay",
    "Contactless Payment using NFC",
  ];

  return (
    <section
      id="pricing-and-payment"
      aria-labelledby="pricing-payment-heading"
      className="bg-white px-4 py-14 sm:px-7 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <h2
            id="pricing-payment-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-[#4d1130] sm:text-4xl"
          >
            Pricing and Payment at Ritas Beauty World
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-12 rounded-full bg-[#a94c64]" />
        </div>

        {/* Pricing */}
        <div className="mb-10">
          <h3 className="text-xl font-bold leading-snug text-[#4d1130] sm:text-2xl">
            What Are Ritas Beauty World’s Prices?
          </h3>

          <p className="mt-3 max-w-4xl text-sm leading-7 text-[#71656a] sm:text-base">
            Ritas Beauty World’s prices are not fixed; they differ for
            each service depending on the products, processes, and
            techniques used to provide that service.
          </p>
        </div>

        {/* Payment methods */}
        <div>
          <h3 className="text-xl font-bold leading-snug text-[#4d1130] sm:text-2xl">
            What Payment Methods Does Ritas Beauty World Accept?
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#71656a] sm:text-base">
            Ritas Beauty World accepts the following payment methods:
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-cols-2">
            {paymentMethods.map((method) => (
              <li
                key={method}
                className="flex items-start gap-3 text-sm leading-7 text-[#49343d] sm:text-base"
              >
                <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-[#a94c64]" />
                {method}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
