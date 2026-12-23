const Stats = () => {
  const stats = [
    { value: "50K+", label: "Active Users" },
    { value: "200+", label: "Premium Tools" },
    { value: "4.9", label: "Rating" },
  ];

  return (
    <section className="bg-brand-gradient py-12 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 items-center text-center text-white">
        {stats.map((item, index) => (
          <div
            key={item.label}
            className={`py-2 ${
              index === 1 ? "md:border-x md:border-white/25" : ""
            }`}
          >
            <h2 className="text-5xl lg:text-[60px] font-extrabold leading-tight">
              {item.value}
            </h2>
            <p className="mt-2 text-xl lg:text-[24px] font-medium">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
