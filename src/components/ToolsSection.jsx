import productsData from "../data/products.json";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

const ToolsSection = ({
  activeTab,
  setActiveTab,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onCheckout,
}) => {
  return (
    <section id="products" className="bg-white py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="text-center max-w-[650px] mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold text-[#101727] leading-tight">
            Premium Digital Tools
          </h2>
          <p className="mt-3 text-[16px] text-[#627382] leading-relaxed">
            Choose from our curated collection of premium digital products
            designed to boost your productivity and creativity.
          </p>

          {/* Toggle Buttons */}
          <div className="mt-8 inline-flex items-center p-1 rounded-full bg-white border border-[#f2f2f2] shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`px-7 py-3 rounded-full text-[16px] transition-all cursor-pointer ${
                activeTab === "products"
                  ? "bg-brand-gradient text-white font-bold"
                  : "text-[#25065d] font-medium hover:text-[#4f39f6]"
              }`}
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("cart")}
              className={`px-7 py-3 rounded-full text-[16px] transition-all cursor-pointer ${
                activeTab === "cart"
                  ? "bg-brand-gradient text-white font-bold"
                  : "text-[#25065d] font-medium hover:text-[#4f39f6]"
              }`}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="mt-10">
          {activeTab === "products" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {productsData.map((product) => {
                const isAdded = cart.some((item) => item.id === product.id);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    isAdded={isAdded}
                  />
                );
              })}
            </div>
          ) : (
            <Cart
              cart={cart}
              onRemoveFromCart={onRemoveFromCart}
              onCheckout={onCheckout}
              onBrowseProducts={() => setActiveTab("products")}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
