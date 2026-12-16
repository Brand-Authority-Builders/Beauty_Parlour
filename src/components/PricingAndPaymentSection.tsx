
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
      className="bg-white px-4 pb-0 pt-12 sm:px-6 sm:pt-16"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Pricing */}
        <div className="mb-8 text-center">
          <h3 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[22px] font-bold leading-[1.3] tracking-tight text-transparent sm:text-2xl">
            What are Rita’s Beauty World’s prices?
          </h3>

          <p className="mx-auto mt-4 max-w-[650px] text-base leading-[1.6] text-black">
            Ritas Beauty World’s prices are not fixed; they differ for
            each service depending on the products, processes, and
            techniques used to provide that service.
          </p>
        </div>

        {/* Payment methods */}
        <div className="text-center">
          <h4 className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-xl font-bold leading-[1.4] tracking-tight text-transparent">
            What payment methods does Rita’s Beauty World accept?
          </h4>

          <p className="mx-auto mt-4 max-w-4xl text-base leading-[1.6] text-black">
            Ritas Beauty World accepts the following payment methods:
          </p>

          <ul className="mx-auto mt-4 flex w-fit max-w-full flex-col items-start gap-2">
            {paymentMethods.map((method) => (
              <li
                key={method}
                className="flex items-start gap-3 text-left text-base leading-[1.6] text-black"
              >
                <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-[#a94c64]" />
                {method}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
