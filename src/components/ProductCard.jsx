const ProductCard = ({ product, onAddToCart, isAdded }) => {
  const { name, description, price, period, tag, tagType, features, icon } =
    product;

  const periodLabel =
    period === "monthly" ? "/mo" : period === "yearly" ? "/yr" : "/one-time";

  const getBadgeStyle = () => {
    if (tagType === "best-seller") {
      return "bg-[#fef3c6] text-[#bb4d00]";
    }
    if (tagType === "popular") {
      return "bg-[#e1e7ff]";
    }
    return "bg-[#dbfce7] text-[#0a883e]";
  };

  return (
    <div className="bg-white border border-[#f2f2f2] rounded-2xl p-6 relative flex flex-col justify-between hover:shadow-md transition-shadow">
      {/* Tag Badge */}
      <span
        className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[14px] font-medium ${getBadgeStyle()}`}
      >
        {tagType === "popular" ? (
          <span className="text-brand-gradient">{tag}</span>
        ) : (
          tag
        )}
      </span>

      <div>
        {/* Product Icon */}
        <div className="w-[60px] h-[60px] rounded-full bg-white border border-[#f2f2f2] flex items-center justify-center">
          {icon === "camera" ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-[#4f39f6]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 8a2 2 0 012-2h2l1.5-2h7L17 6h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8z"
              />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
          ) : (
            <img
              src={icon}
              alt={name}
              className="w-8 h-8 object-contain"
            />
          )}
        </div>

        {/* Name & Description */}
        <h3 className="mt-4 text-[22px] sm:text-[24px] font-bold text-[#101727]">
          {name}
        </h3>
        <p className="mt-2 text-[15px] sm:text-[16px] text-[#627382] leading-relaxed">
          {description}
        </p>

        {/* Price */}
        <div className="mt-4 flex items-baseline">
          <span className="text-[24px] font-bold text-[#101727]">${price}</span>
          <span className="text-[16px] text-[#627382] ml-1">{periodLabel}</span>
        </div>

        {/* Features */}
        <ul className="mt-4 space-y-2">
          {features.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 text-[14px] sm:text-[15px] text-[#627382]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-[#4f39f6] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Buy Now Button */}
      <button
        type="button"
        onClick={() => onAddToCart(product)}
        className={`mt-6 w-full py-3.5 rounded-full text-[16px] font-bold transition-opacity cursor-pointer ${
          isAdded
            ? "bg-[#e1e7ff] text-[#4f39f6]"
            : "bg-brand-gradient text-white hover:opacity-95"
        }`}
      >
        {isAdded ? "Added to cart" : "Buy Now"}
      </button>
    </div>
  );
};

export default ProductCard;
