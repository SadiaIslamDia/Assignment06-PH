const Banner = () => {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 bg-[#e1e7ff] px-4 py-2 rounded-full">
            <span className="w-4 h-4 rounded-full bg-brand-gradient flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-white/40 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-white"></span>
              </span>
            </span>
            <span className="text-[14px] sm:text-[16px] font-medium text-brand-gradient">
              New: AI-Powered Tools Available
            </span>
          </div>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[72px] font-extrabold text-[#101727] leading-[1.15] tracking-tight">
            Supercharge Your <br className="hidden sm:block" />
            Digital Workflow
          </h1>

          <p className="mt-5 text-[16px] sm:text-[18px] text-[#627382] leading-relaxed max-w-[600px]">
            Access premium AI tools, design assets, templates, and productivity
            software—all in one place. Start creating faster today.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center bg-brand-gradient text-white text-[16px] font-bold px-7 py-3.5 rounded-full hover:opacity-95 transition-opacity"
            >
              Explore Products
            </a>

            <a
              href="#features"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-[#e5e7eb] hover:bg-[#f9fafc] transition-colors"
            >
              <img
                src="/assets/Play.png"
                alt="Play"
                className="w-5 h-5 object-contain"
              />
              <span className="text-[16px] font-bold text-brand-gradient">
                Watch Demo
              </span>
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <img
            src="/assets/banner.png"
            alt="Digital Workflow Illustration"
            className="w-full max-w-[500px] rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
