const Steps = () => {
  const steps = [
    {
      number: "01",
      title: "Create Account",
      description:
        "Sign up for free in seconds. No credit card required to get started.",
      icon: "/assets/user.png",
    },
    {
      number: "02",
      title: "Choose Products",
      description:
        "Browse our catalog and select the tools that fit your needs.",
      icon: "/assets/package.png",
    },
    {
      number: "03",
      title: "Start Creating",
      description: "Download and start using your premium tools immediately.",
      icon: "/assets/rocket.png",
    },
  ];

  return (
    <section id="features" className="bg-[#f9fafc] py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-[600px] mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-[#101727] leading-tight">
            Get Started in 3 Steps
          </h2>
          <p className="mt-3 text-[16px] text-[#627382]">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#f1f1f1] rounded-2xl p-8 text-center relative hover:shadow-md transition-shadow"
            >
              <span className="w-10 h-10 rounded-full bg-brand-gradient text-white text-[14px] font-bold flex items-center justify-center absolute top-5 right-5">
                {step.number}
              </span>

              <div className="w-[100px] h-[100px] rounded-full bg-[#eef0ff] mx-auto mt-6 flex items-center justify-center">
                <img
                  src={step.icon}
                  alt={step.title}
                  className="w-12 h-12 object-contain"
                />
              </div>

              <h3 className="mt-6 text-[24px] font-bold text-[#101727]">
                {step.title}
              </h3>
              <p className="mt-3 text-[16px] text-[#627382] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
