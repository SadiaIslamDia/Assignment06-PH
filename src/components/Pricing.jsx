const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      subtitle: "Perfect for getting started",
      price: "$0",
      period: "/month",
      featured: false,
      buttonText: "Get Started Free",
      features: [
        "Access to 10 free tools",
        "Basic templates",
        "Community support",
        "1 project per month",
      ],
    },
    {
      name: "Pro",
      subtitle: "Best for professionals",
      price: "$29",
      period: "/month",
      featured: true,
      badge: "Most Popular",
      buttonText: "Start Pro Trial",
      features: [
        "Access to all premium tools",
        "Unlimited templates",
        "Priority support",
        "Unlimited projects",
        "Cloud sync",
        "Advanced analytics",
      ],
    },
    {
      name: "Enterprise",
      subtitle: "For teams and businesses",
      price: "$99",
      period: "/month",
      featured: false,
      buttonText: "Contact Sales",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Custom integrations",
        "Dedicated support",
        "SLA guarantee",
        "Custom branding",
      ],
    },
  ];

  return (
    <section id="pricing" className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[600px] mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-[#101727] leading-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-3 text-[16px] text-[#627382]">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 sm:p-8 relative flex flex-col justify-between ${
                plan.featured
                  ? "bg-brand-gradient text-white shadow-lg"
                  : "bg-[#f9fafc] border border-[#f2f2f2] text-[#101727]"
              }`}
            >
              {plan.badge && (
                <span className="bg-[#fef3c6] text-[#bb4d00] text-[14px] font-medium px-4 py-1 rounded-full absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  {plan.badge}
                </span>
              )}

              <div>
                <h3 className="text-[24px] font-bold">{plan.name}</h3>
                <p
                  className={`mt-1.5 text-[16px] ${
                    plan.featured ? "text-white/90" : "text-[#627382]"
                  }`}
                >
                  {plan.subtitle}
                </p>

                <div className="mt-6 flex items-baseline">
                  <span className="text-[40px] font-bold leading-none">
                    {plan.price}
                  </span>
                  <span
                    className={`ml-1 text-[20px] ${
                      plan.featured ? "text-white/90" : "text-[#627382]"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`w-5 h-5 shrink-0 ${
                          plan.featured ? "text-white" : "text-[#4f39f6]"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span
                        className={`text-[16px] font-medium ${
                          plan.featured ? "text-white" : "text-[#627382]"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#products"
                className={`mt-8 w-full py-3.5 rounded-full text-center text-[16px] font-bold block transition-opacity hover:opacity-95 ${
                  plan.featured
                    ? "bg-white"
                    : "bg-brand-gradient text-white"
                }`}
              >
                {plan.featured ? (
                  <span className="text-brand-gradient">{plan.buttonText}</span>
                ) : (
                  plan.buttonText
                )}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
