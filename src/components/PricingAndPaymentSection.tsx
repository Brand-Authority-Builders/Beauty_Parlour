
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
      aria-label="Pricing and payment information"
      className="bg-white px-4 py-14 sm:px-7 sm:py-16 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Pricing */}
        <div className="mb-12 text-center">
          <h2 className="text-xl font-bold leading-snug text-[#4d1130] sm:text-2xl">
            What Are Ritas Beauty World’s Prices?
          </h2>

          <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-[#71656a] sm:text-base">
            Ritas Beauty World’s prices are not fixed; they differ for
            each service depending on the products, processes, and
            techniques used to provide that service.
          </p>
        </div>

        {/* Payment methods */}
        <div className="text-center">
          <h2 className="text-xl font-bold leading-snug text-[#4d1130] sm:text-2xl">
            What Payment Methods Does Ritas Beauty World Accept?
          </h2>

          <p className="mx-auto mt-4 max-w-4xl text-sm leading-7 text-[#71656a] sm:text-base">
            Ritas Beauty World accepts the following payment methods:
          </p>

          <ul className="mx-auto mt-5 flex max-w-2xl flex-col items-center gap-3">
            {paymentMethods.map((method) => (
              <li
                key={method}
                className="flex items-start gap-3 text-left text-sm leading-7 text-[#49343d] sm:text-base"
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
