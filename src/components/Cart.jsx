const Cart = ({ cart, onRemoveFromCart, onCheckout, onBrowseProducts }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="bg-white border border-[#f2f2f2] rounded-2xl p-6 sm:p-10">
      <h3 className="text-[24px] font-bold text-[#101727] mb-6">Your Cart</h3>

      {cart.length === 0 ? (
        <div className="text-center py-12 bg-[#f9fafc] rounded-2xl px-4">
          <p className="text-[18px] font-semibold text-[#101727]">
            Your cart is empty
          </p>
          <p className="mt-2 text-[15px] text-[#627382]">
            Browse our digital tools and add products to your cart.
          </p>
          <button
            type="button"
            onClick={onBrowseProducts}
            className="mt-6 bg-brand-gradient text-white font-bold text-[15px] px-6 py-3 rounded-full cursor-pointer hover:opacity-95 transition-opacity"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div>
          {/* 1-Column Cart Items */}
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-[#f9fafc] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-[60px] h-[60px] rounded-full bg-white border border-[#f2f2f2] flex items-center justify-center shrink-0">
                    {item.icon === "camera" ? (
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
                        src={item.icon}
                        alt={item.name}
                        className="w-8 h-8 object-contain"
                      />
                    )}
                  </div>

                  <div>
                    <h4 className="text-[18px] sm:text-[20px] font-semibold text-[#101727]">
                      {item.name}
                    </h4>
                    <p className="text-[16px] font-medium text-[#627382] mt-0.5">
                      ${item.price}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveFromCart(item)}
                  className="text-[16px] font-bold text-[#ff3980] hover:underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#f2f2f2]">
            <span className="text-[16px] text-[#627382]">Total:</span>
            <span className="text-[24px] font-bold text-[#101727]">
              ${totalPrice}
            </span>
          </div>

          {/* Proceed to Checkout */}
          <button
            type="button"
            onClick={onCheckout}
            className="mt-6 w-full py-3.5 rounded-full bg-brand-gradient text-white text-[16px] font-bold cursor-pointer hover:opacity-95 transition-opacity"
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
