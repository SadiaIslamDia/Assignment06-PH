const CTA = () => {
  return (
    <section className="bg-brand-gradient py-16 lg:py-24 text-center text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-tight">
          Ready to Transform Your Workflow?
        </h2>
        <p className="mt-4 text-[16px] text-white/90 max-w-[640px] mx-auto leading-relaxed">
          Join thousands of professionals who are already using Digitools to
          work smarter. <br className="hidden sm:block" />
          Start your free trial today.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#products"
            className="bg-white px-7 py-3.5 rounded-full text-[16px] font-semibold hover:opacity-95 transition-opacity"
          >
            <span className="text-brand-gradient">Explore Products</span>
          </a>
          <a
            href="#pricing"
            className="border border-white text-white px-7 py-3.5 rounded-full text-[16px] font-semibold hover:bg-white/10 transition-colors"
          >
            View Pricing
          </a>
        </div>

        <p className="mt-5 text-[15px] text-white/90">
          14-day free trial • No credit card required • Cancel anytime
        </p>
      </div>
    </section>
  );
};

export default CTA;
